import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TextInput,
  Alert,
  Image,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';

interface CreateJobScreenProps {
  visible: boolean;
  onClose: () => void;
}

export default function CreateJobScreen({ visible, onClose }: CreateJobScreenProps) {
  const [formData, setFormData] = useState({
    date: new Date(),
    time: new Date(),
    jobName: '',
    customerName: '',
    address: '',
    jobSource: '',
    jobDescription: '',
  });
  
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const jobSources = ['Walk-in', 'Phone Call', 'Website', 'Referral', 'Social Media', 'Other'];

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setFormData(prev => ({ ...prev, date: selectedDate }));
    }
  };

  const handleTimeChange = (event: any, selectedTime?: Date) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }
    if (selectedTime) {
      setFormData(prev => ({ ...prev, time: selectedTime }));
    }
  };

  const closeDatePicker = () => {
    setShowDatePicker(false);
  };

  const closeTimePicker = () => {
    setShowTimePicker(false);
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'Permission to access camera roll is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permission required', 'Permission to access camera is required!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const showImageOptions = () => {
    Alert.alert(
      'Select Image',
      'Choose from where you want to select an image',
      [
        { text: 'Camera', onPress: takePhoto },
        { text: 'Gallery', onPress: pickImage },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleSubmit = () => {
    // Validate required fields
    if (!formData.jobName.trim()) {
      Alert.alert('Error', 'Job Name is required');
      return;
    }
    if (!formData.customerName.trim()) {
      Alert.alert('Error', 'Customer Name is required');
      return;
    }
    if (!formData.address.trim()) {
      Alert.alert('Error', 'Address is required');
      return;
    }

    // Here you would typically send the data to your backend
    console.log('Creating job:', formData);
    Alert.alert('Success', 'Job created successfully!', [
      { text: 'OK', onPress: onClose }
    ]);
  };

  const resetForm = () => {
    setFormData({
      date: new Date(),
      time: new Date(),
      jobName: '',
      customerName: '',
      address: '',
      jobSource: '',
      jobDescription: '',
    });
    setSelectedImage(null);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString();
  };

  const formatTime = (time: Date) => {
    return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={globalStyles.container}>
        {/* Header */}
        <View style={[globalStyles.header, { borderBottomWidth: 1, borderBottomColor: colors.gray200 }]}>
          <View style={globalStyles.row}>
            <TouchableOpacity onPress={onClose} style={{ padding: 8 }}>
              <Ionicons name="close" size={24} color={colors.gray600} />
            </TouchableOpacity>
            <Text style={[globalStyles.headerTitle, { marginLeft: 16 }]}>Create New Job</Text>
          </View>
          <TouchableOpacity onPress={resetForm}>
            <Text style={[globalStyles.smallText, { color: colors.blue500, fontWeight: '500' }]}>Reset</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={globalStyles.padding}>
          {/* Date and Time */}
          <View style={[globalStyles.grid2, { marginBottom: 20 }]}>
            <View style={globalStyles.gridItem2}>
              <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Date *</Text>
              <TouchableOpacity
                style={[globalStyles.input, globalStyles.row, { justifyContent: 'space-between' }]}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={globalStyles.bodyText}>{formatDate(formData.date)}</Text>
                <Ionicons name="calendar-outline" size={20} color={colors.gray400} />
              </TouchableOpacity>
            </View>
            
            <View style={globalStyles.gridItem2}>
              <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Time *</Text>
              <TouchableOpacity
                style={[globalStyles.input, globalStyles.row, { justifyContent: 'space-between' }]}
                onPress={() => setShowTimePicker(true)}
              >
                <Text style={globalStyles.bodyText}>{formatTime(formData.time)}</Text>
                <Ionicons name="time-outline" size={20} color={colors.gray400} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Job Name */}
          <View style={{ marginBottom: 20 }}>
            <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Job Name *</Text>
            <TextInput
              style={globalStyles.input}
              value={formData.jobName}
              onChangeText={(text) => setFormData(prev => ({ ...prev, jobName: text }))}
              placeholder="Enter job name"
              placeholderTextColor={colors.gray400}
            />
          </View>

          {/* Customer Name */}
          <View style={{ marginBottom: 20 }}>
            <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Customer Name *</Text>
            <TextInput
              style={globalStyles.input}
              value={formData.customerName}
              onChangeText={(text) => setFormData(prev => ({ ...prev, customerName: text }))}
              placeholder="Enter customer name"
              placeholderTextColor={colors.gray400}
            />
          </View>

          {/* Address */}
          <View style={{ marginBottom: 20 }}>
            <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Address *</Text>
            <TextInput
              style={[globalStyles.input, { height: 80 }]}
              value={formData.address}
              onChangeText={(text) => setFormData(prev => ({ ...prev, address: text }))}
              placeholder="Enter full address"
              placeholderTextColor={colors.gray400}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Job Source */}
          <View style={{ marginBottom: 20 }}>
            <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Job Source</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={globalStyles.row}>
                {jobSources.map((source, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      globalStyles.statusBadge,
                      {
                        backgroundColor: formData.jobSource === source ? colors.blue500 : colors.gray100,
                        marginRight: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                      }
                    ]}
                    onPress={() => setFormData(prev => ({ ...prev, jobSource: source }))}
                  >
                    <Text style={[
                      globalStyles.smallText,
                      {
                        color: formData.jobSource === source ? colors.white : colors.gray600,
                        fontWeight: '500'
                      }
                    ]}>
                      {source}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Photo Attachment */}
          <View style={{ marginBottom: 20 }}>
            <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Photo Attachment</Text>
            <TouchableOpacity
              style={[
                globalStyles.card,
                {
                  height: 120,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderStyle: 'dashed',
                  borderWidth: 2,
                  borderColor: colors.gray300,
                  backgroundColor: colors.gray50,
                }
              ]}
              onPress={showImageOptions}
            >
              {selectedImage ? (
                <Image
                  source={{ uri: selectedImage }}
                  style={{ width: '100%', height: '100%', borderRadius: 8 }}
                  resizeMode="cover"
                />
              ) : (
                <View style={{ alignItems: 'center' }}>
                  <Ionicons name="camera-outline" size={32} color={colors.gray400} />
                  <Text style={[globalStyles.smallText, { color: colors.gray400, marginTop: 8 }]}>
                    Tap to add photo
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Job Description */}
          <View style={{ marginBottom: 20 }}>
            <Text style={[globalStyles.smallText, { marginBottom: 8, fontWeight: '500' }]}>Job Description</Text>
            <TextInput
              style={[globalStyles.input, { height: 100 }]}
              value={formData.jobDescription}
              onChangeText={(text) => setFormData(prev => ({ ...prev, jobDescription: text }))}
              placeholder="Enter job description"
              placeholderTextColor={colors.gray400}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[globalStyles.primaryButton, { marginBottom: 40 }]}
            onPress={handleSubmit}
          >
            <Text style={globalStyles.primaryButtonText}>Create Job</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Date Picker */}
        {showDatePicker && Platform.OS === 'ios' && (
          <Modal
            transparent={true}
            animationType="slide"
            visible={showDatePicker}
            onRequestClose={closeDatePicker}
          >
            <View style={{
              flex: 1,
              justifyContent: 'flex-end',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}>
              <View style={{
                backgroundColor: colors.white,
                paddingBottom: 34,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
              }}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.gray200,
                }}>
                  <TouchableOpacity onPress={closeDatePicker}>
                    <Text style={[globalStyles.bodyText, { color: colors.blue500 }]}>Cancel</Text>
                  </TouchableOpacity>
                  <Text style={[globalStyles.bodyText, { fontWeight: '600' }]}>Select Date</Text>
                  <TouchableOpacity onPress={closeDatePicker}>
                    <Text style={[globalStyles.bodyText, { color: colors.blue500 }]}>Done</Text>
                  </TouchableOpacity>
                </View>
                <DateTimePicker
                  value={formData.date}
                  mode="date"
                  display="spinner"
                  onChange={handleDateChange}
                  style={{ height: 200 }}
                />
              </View>
            </View>
          </Modal>
        )}

        {showDatePicker && Platform.OS === 'android' && (
          <DateTimePicker
            value={formData.date}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )}

        {/* Time Picker */}
        {showTimePicker && Platform.OS === 'ios' && (
          <Modal
            transparent={true}
            animationType="slide"
            visible={showTimePicker}
            onRequestClose={closeTimePicker}
          >
            <View style={{
              flex: 1,
              justifyContent: 'flex-end',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}>
              <View style={{
                backgroundColor: colors.white,
                paddingBottom: 34,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
              }}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.gray200,
                }}>
                  <TouchableOpacity onPress={closeTimePicker}>
                    <Text style={[globalStyles.bodyText, { color: colors.blue500 }]}>Cancel</Text>
                  </TouchableOpacity>
                  <Text style={[globalStyles.bodyText, { fontWeight: '600' }]}>Select Time</Text>
                  <TouchableOpacity onPress={closeTimePicker}>
                    <Text style={[globalStyles.bodyText, { color: colors.blue500 }]}>Done</Text>
                  </TouchableOpacity>
                </View>
                <DateTimePicker
                  value={formData.time}
                  mode="time"
                  display="spinner"
                  onChange={handleTimeChange}
                  style={{ height: 200 }}
                />
              </View>
            </View>
          </Modal>
        )}

        {showTimePicker && Platform.OS === 'android' && (
          <DateTimePicker
            value={formData.time}
            mode="time"
            display="default"
            onChange={handleTimeChange}
          />
        )}
      </SafeAreaView>
    </Modal>
  );
}