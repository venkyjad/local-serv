import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

export default function OnboardingScreen() {
  const navigation = useNavigation();
  const [activeStep, setActiveStep] = useState(1);
  const [kycStatus] = useState({
    personal: 'pending',
    business: 'pending',
    documents: 'pending',
    verification: 'pending'
  });

  const steps = [
    { id: 1, title: 'Personal Info', icon: 'person-outline', status: kycStatus.personal },
    { id: 2, title: 'Business Details', icon: 'business-outline', status: kycStatus.business },
    { id: 3, title: 'Documents', icon: 'document-text-outline', status: kycStatus.documents },
    { id: 4, title: 'Verification', icon: 'shield-checkmark-outline', status: kycStatus.verification }
  ];

  const renderPersonalInfo = () => (
    <View>
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Full Name</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="Enter your full name"
          placeholderTextColor={colors.gray400}
        />
      </View>
      
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Phone Number</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="+91 98765 43210"
          placeholderTextColor={colors.gray400}
          keyboardType="phone-pad"
        />
      </View>
      
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Email Address</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="your@email.com"
          placeholderTextColor={colors.gray400}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>
      
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Address</Text>
        <TextInput
          style={[globalStyles.input, { height: 80, textAlignVertical: 'top' }]}
          placeholder="Enter your complete address"
          placeholderTextColor={colors.gray400}
          multiline
          maxLength={500}
        />
      </View>
    </View>
  );

  const renderBusinessDetails = () => (
    <View>
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Business Name</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="Your business name"
          placeholderTextColor={colors.gray400}
        />
      </View>
      
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Business Type</Text>
        <TouchableOpacity style={[globalStyles.input, globalStyles.rowBetween]}>
          <Text style={{ color: colors.gray400 }}>Individual/Proprietorship</Text>
          <Ionicons name="chevron-down" size={20} color={colors.gray400} />
        </TouchableOpacity>
      </View>
      
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>GST Number (Optional)</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="22AAAAA0000A1Z5"
          placeholderTextColor={colors.gray400}
          autoCapitalize="characters"
        />
      </View>
      
      <View style={{ marginBottom: 16 }}>
        <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Years of Experience</Text>
        <TouchableOpacity style={[globalStyles.input, globalStyles.rowBetween]}>
          <Text style={{ color: colors.gray400 }}>1-2 years</Text>
          <Ionicons name="chevron-down" size={20} color={colors.gray400} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderDocuments = () => (
    <View>
      <View style={[globalStyles.card, { backgroundColor: colors.blue100, borderColor: colors.blue200, marginBottom: 24 }]}>
        <View style={globalStyles.row}>
          <Ionicons name="information-circle-outline" size={20} color={colors.blue500} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={[globalStyles.bodyText, { fontWeight: '500', color: colors.blue900, marginBottom: 4 }]}>
              Document Requirements
            </Text>
            <Text style={[globalStyles.smallText, { color: colors.blue700 }]}>
              Please upload clear photos of your documents. All documents should be valid and clearly readable.
            </Text>
          </View>
        </View>
      </View>

      {[
        { title: 'Aadhaar Card', desc: 'Government issued ID proof', icon: 'card-outline' },
        { title: 'PAN Card', desc: 'Permanent Account Number', icon: 'card-outline' },
        { title: 'Bank Passbook', desc: 'First page with account details', icon: 'library-outline' },
        { title: 'Address Proof', desc: 'Utility bill or rental agreement', icon: 'home-outline' }
      ].map((doc, index) => (
        <View key={index} style={[globalStyles.card, { borderWidth: 1, borderColor: colors.gray200, marginBottom: 16 }]}>
          <View style={[globalStyles.rowBetween, { marginBottom: 12 }]}>
            <View style={globalStyles.row}>
              <View style={[globalStyles.iconContainer, { backgroundColor: colors.gray100 }]}>
                <Ionicons name={doc.icon as any} size={20} color={colors.gray600} />
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 2 }]}>{doc.title}</Text>
                <Text style={globalStyles.smallText}>{doc.desc}</Text>
              </View>
            </View>
            <Ionicons name="cloud-upload-outline" size={20} color={colors.blue500} />
          </View>
          
          <TouchableOpacity 
            style={{
              borderWidth: 2,
              borderStyle: 'dashed',
              borderColor: colors.gray200,
              borderRadius: 8,
              paddingVertical: 24,
              alignItems: 'center',
            }}
            onPress={() => Alert.alert('Upload Document', 'Camera functionality would be implemented here')}
          >
            <Ionicons name="camera-outline" size={32} color={colors.gray400} style={{ marginBottom: 8 }} />
            <Text style={[globalStyles.smallText, { marginBottom: 4 }]}>Tap to upload document</Text>
            <Text style={globalStyles.captionText}>JPG, PNG up to 5MB</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );

  const renderVerification = () => (
    <View style={{ alignItems: 'center' }}>
      <View style={[globalStyles.iconContainer, { 
        width: 96, 
        height: 96, 
        backgroundColor: colors.yellow100, 
        marginBottom: 24 
      }]}>
        <Ionicons name="time-outline" size={48} color={colors.yellow500} />
      </View>
      
      <Text style={[globalStyles.title, { textAlign: 'center', marginBottom: 8 }]}>
        Verification in Progress
      </Text>
      <Text style={[globalStyles.bodyText, { textAlign: 'center', marginBottom: 24 }]}>
        Your documents are being reviewed by our team. This usually takes 24-48 hours.
      </Text>
      
      <View style={[globalStyles.card, { backgroundColor: colors.gray50, width: '100%', marginBottom: 24 }]}>
        <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 12 }]}>Verification Status</Text>
        
        {[
          { item: 'Document Upload', status: 'completed' },
          { item: 'Document Review', status: 'progress' },
          { item: 'Background Check', status: 'pending' },
          { item: 'Final Approval', status: 'pending' }
        ].map((step, index) => (
          <View key={index} style={[globalStyles.row, { marginBottom: 12 }]}>
            <View style={[
              {
                width: 24,
                height: 24,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              },
              step.status === 'completed' && { backgroundColor: colors.green500 },
              step.status === 'progress' && { backgroundColor: colors.yellow500 },
              step.status === 'pending' && { backgroundColor: colors.gray200 }
            ]}>
              {step.status === 'completed' ? (
                <Ionicons name="checkmark" size={14} color={colors.white} />
              ) : step.status === 'progress' ? (
                <Ionicons name="time-outline" size={14} color={colors.white} />
              ) : (
                <View style={{ width: 8, height: 8, backgroundColor: colors.gray400, borderRadius: 4 }} />
              )}
            </View>
            <Text style={globalStyles.smallText}>{step.item}</Text>
          </View>
        ))}
      </View>

      <View style={[globalStyles.card, { backgroundColor: colors.blue100, borderColor: colors.blue200, width: '100%' }]}>
        <View style={globalStyles.row}>
          <Ionicons name="bulb-outline" size={20} color={colors.blue500} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={[globalStyles.bodyText, { fontWeight: '500', color: colors.blue900, marginBottom: 4 }]}>
              What happens next?
            </Text>
            <Text style={[globalStyles.smallText, { color: colors.blue700 }]}>
              Once verified, you'll be able to receive job requests and start earning with UrbanCompany.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={globalStyles.container}>
      {/* Header */}
      <View style={globalStyles.header}>
        <View style={globalStyles.row}>
          <TouchableOpacity 
            style={globalStyles.iconContainer}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.gray600} />
          </TouchableOpacity>
          <View style={{ marginLeft: 16 }}>
            <Text style={globalStyles.headerTitle}>KYC Verification</Text>
            <Text style={globalStyles.headerSubtitle}>Complete your profile verification</Text>
          </View>
        </View>
      </View>

      {/* Progress Steps */}
      <View style={[globalStyles.padding, { backgroundColor: colors.white }]}>
        <View style={[globalStyles.rowBetween, { marginBottom: 16 }]}>
          {steps.map((step, index) => (
            <View key={step.id} style={[globalStyles.column, { alignItems: 'center', flex: 1 }]}>
              <View style={[
                globalStyles.iconContainer,
                {
                  marginBottom: 8,
                  backgroundColor: activeStep === step.id ? colors.blue500 : 
                                  activeStep > step.id ? colors.green500 : colors.gray200
                }
              ]}>
                <Ionicons 
                  name={step.icon as any} 
                  size={20} 
                  color={activeStep >= step.id ? colors.white : colors.gray400} 
                />
              </View>
              <Text style={[globalStyles.captionText, { fontWeight: '500', textAlign: 'center' }]}>
                {step.title}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Form Content */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={globalStyles.padding}>
        <View style={[globalStyles.card, { marginBottom: 100 }]}>
          {activeStep === 1 && renderPersonalInfo()}
          {activeStep === 2 && renderBusinessDetails()}
          {activeStep === 3 && renderDocuments()}
          {activeStep === 4 && renderVerification()}
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      {activeStep < 4 && (
        <View style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.gray200,
          padding: 16,
        }}>
          <View style={globalStyles.row}>
            {activeStep > 1 && (
              <TouchableOpacity 
                style={[globalStyles.secondaryButton, { flex: 1, marginRight: 12 }]}
                onPress={() => setActiveStep(activeStep - 1)}
              >
                <Text style={globalStyles.secondaryButtonText}>Previous</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity 
              style={[globalStyles.primaryButton, { flex: 1, marginLeft: activeStep > 1 ? 12 : 0 }]}
              onPress={() => setActiveStep(Math.min(activeStep + 1, 4))}
            >
              <Text style={globalStyles.primaryButtonText}>
                {activeStep === 3 ? 'Submit for Review' : 'Continue'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}