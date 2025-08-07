import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
  rating: number;
  totalJobs: number;
  joinedDate: string;
  avatar?: string;
}

export default function TeamScreen() {
  const navigation = useNavigation();
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    role: '',
    phone: '',
    email: '',
  });

  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Priya Sharma',
      role: 'Senior Technician',
      phone: '+91 98765 43210',
      email: 'priya.sharma@gmail.com',
      status: 'active',
      rating: 4.8,
      totalJobs: 156,
      joinedDate: '2023-03-15',
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      role: 'Assistant Technician',
      phone: '+91 97654 32109',
      email: 'rajesh.kumar@gmail.com',
      status: 'active',
      rating: 4.5,
      totalJobs: 89,
      joinedDate: '2023-06-20',
    },
    {
      id: '3',
      name: 'Amit Singh',
      role: 'Apprentice',
      phone: '+91 96543 21098',
      email: 'amit.singh@gmail.com',
      status: 'inactive',
      rating: 4.2,
      totalJobs: 34,
      joinedDate: '2023-09-10',
    },
  ];

  const getStatusColor = (status: string) => {
    return status === 'active' ? colors.green500 : colors.gray400;
  };

  const getStatusBgColor = (status: string) => {
    return status === 'active' ? colors.green100 : colors.gray100;
  };

  const handleAddMember = () => {
    if (!newMember.name || !newMember.role || !newMember.phone) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert('Success', 'Team member added successfully!');
    setNewMember({ name: '', role: '', phone: '', email: '' });
    setShowAddMember(false);
  };

  const renderTeamMember = (member: TeamMember) => (
    <View key={member.id} style={[globalStyles.card, { marginBottom: 12 }]}>
      <View style={[globalStyles.rowBetween, { marginBottom: 12 }]}>
        <View style={globalStyles.row}>
          <View style={[
            globalStyles.iconContainer, 
            { backgroundColor: colors.blue100, marginRight: 12 }
          ]}>
            <Text style={{ 
              color: colors.blue600, 
              fontWeight: 'bold', 
              fontSize: 16 
            }}>
              {member.name.split(' ').map(n => n[0]).join('')}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[globalStyles.bodyText, { fontWeight: '600', marginBottom: 2 }]}>
              {member.name}
            </Text>
            <Text style={[globalStyles.smallText, { color: colors.gray600 }]}>
              {member.role}
            </Text>
          </View>
        </View>
        <View style={[
          globalStyles.statusBadge,
          { backgroundColor: getStatusBgColor(member.status) }
        ]}>
          <Text style={{
            fontSize: 12,
            fontWeight: '500',
            color: getStatusColor(member.status),
            textTransform: 'capitalize',
          }}>
            {member.status}
          </Text>
        </View>
      </View>

      <View style={[globalStyles.grid2, { marginBottom: 12 }]}>
        <View style={globalStyles.gridItem2}>
          <View style={globalStyles.row}>
            <Ionicons name="star" size={14} color={colors.yellow500} />
            <Text style={[globalStyles.smallText, { marginLeft: 4, fontWeight: '500' }]}>
              {member.rating}
            </Text>
          </View>
        </View>
        <View style={globalStyles.gridItem2}>
          <Text style={[globalStyles.smallText, { color: colors.gray600 }]}>
            {member.totalJobs} jobs completed
          </Text>
        </View>
      </View>

      <View style={[globalStyles.grid2, { marginBottom: 12 }]}>
        <View style={globalStyles.gridItem2}>
          <View style={[globalStyles.row, { marginBottom: 4 }]}>
            <Ionicons name="call-outline" size={12} color={colors.gray400} />
            <Text style={[globalStyles.captionText, { marginLeft: 4 }]}>Phone</Text>
          </View>
          <Text style={[globalStyles.smallText, { fontWeight: '500' }]}>{member.phone}</Text>
        </View>
        <View style={globalStyles.gridItem2}>
          <View style={[globalStyles.row, { marginBottom: 4 }]}>
            <Ionicons name="calendar-outline" size={12} color={colors.gray400} />
            <Text style={[globalStyles.captionText, { marginLeft: 4 }]}>Joined</Text>
          </View>
          <Text style={[globalStyles.smallText, { fontWeight: '500' }]}>
            {new Date(member.joinedDate).toLocaleDateString('en-US', { 
              month: 'short', 
              year: 'numeric' 
            })}
          </Text>
        </View>
      </View>

      <View style={globalStyles.row}>
        <TouchableOpacity style={[globalStyles.secondaryButton, { flex: 1, marginRight: 6 }]}>
          <Ionicons name="call-outline" size={16} color={colors.gray600} />
          <Text style={[globalStyles.secondaryButtonText, { marginLeft: 8 }]}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[globalStyles.secondaryButton, { flex: 1, marginLeft: 6 }]}>
          <Ionicons name="create-outline" size={16} color={colors.gray600} />
          <Text style={[globalStyles.secondaryButtonText, { marginLeft: 8 }]}>Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const activeMembers = teamMembers.filter(m => m.status === 'active').length;
  const totalJobs = teamMembers.reduce((sum, m) => sum + m.totalJobs, 0);
  const avgRating = teamMembers.reduce((sum, m) => sum + m.rating, 0) / teamMembers.length;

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
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={globalStyles.headerTitle}>Team Management</Text>
            <Text style={globalStyles.headerSubtitle}>{teamMembers.length} team members</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={globalStyles.iconContainer}
          onPress={() => setShowAddMember(true)}
        >
          <Ionicons name="person-add-outline" size={24} color={colors.blue500} />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={[globalStyles.padding, globalStyles.bottomTabsSpacing]}>
        {/* Team Stats */}
        <View style={[globalStyles.row, { marginBottom: 24 }]}>
          <View style={[globalStyles.cardSmall, { flex: 1, alignItems: 'center', marginRight: 8 }]}>
            <Text style={[globalStyles.title, { fontSize: 20, color: colors.blue600, marginBottom: 4 }]}>
              {activeMembers}
            </Text>
            <Text style={globalStyles.captionText}>Active Members</Text>
          </View>
          <View style={[globalStyles.cardSmall, { flex: 1, alignItems: 'center', marginHorizontal: 4 }]}>
            <Text style={[globalStyles.title, { fontSize: 20, color: colors.green600, marginBottom: 4 }]}>
              {totalJobs}
            </Text>
            <Text style={globalStyles.captionText}>Total Jobs</Text>
          </View>
          <View style={[globalStyles.cardSmall, { flex: 1, alignItems: 'center', marginLeft: 8 }]}>
            <Text style={[globalStyles.title, { fontSize: 20, color: colors.yellow600, marginBottom: 4 }]}>
              {avgRating.toFixed(1)}
            </Text>
            <Text style={globalStyles.captionText}>Avg Rating</Text>
          </View>
        </View>

        {/* Team Members List */}
        <View style={{ marginBottom: 24 }}>
          <Text style={[globalStyles.subtitle, { marginBottom: 16 }]}>Team Members</Text>
          {teamMembers.map(renderTeamMember)}
        </View>

        {/* Add Member Button */}
        <TouchableOpacity
          style={[globalStyles.primaryButton, { marginBottom: 16 }]}
          onPress={() => setShowAddMember(true)}
        >
          <View style={globalStyles.row}>
            <Ionicons name="person-add-outline" size={20} color={colors.white} />
            <Text style={[globalStyles.primaryButtonText, { marginLeft: 8 }]}>Add Team Member</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Add Member Modal */}
      <Modal
        visible={showAddMember}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAddMember(false)}
      >
        <View style={globalStyles.modalOverlay}>
          <View style={globalStyles.modalContainer}>
            <View style={globalStyles.modalHeader}>
              <Text style={globalStyles.modalTitle}>Add Team Member</Text>
              <TouchableOpacity 
                onPress={() => setShowAddMember(false)}
                style={[globalStyles.iconContainerSmall, { backgroundColor: colors.gray100 }]}
              >
                <Ionicons name="close" size={20} color={colors.gray600} />
              </TouchableOpacity>
            </View>

            <ScrollView style={globalStyles.modalContent} showsVerticalScrollIndicator={false}>
              <View style={{ marginBottom: 16 }}>
                <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Full Name *</Text>
                <TextInput
                  style={globalStyles.input}
                  placeholder="Enter full name"
                  value={newMember.name}
                  onChangeText={(text) => setNewMember({ ...newMember, name: text })}
                />
              </View>

              <View style={{ marginBottom: 16 }}>
                <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Role *</Text>
                <TextInput
                  style={globalStyles.input}
                  placeholder="e.g., Senior Technician"
                  value={newMember.role}
                  onChangeText={(text) => setNewMember({ ...newMember, role: text })}
                />
              </View>

              <View style={{ marginBottom: 16 }}>
                <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Phone Number *</Text>
                <TextInput
                  style={globalStyles.input}
                  placeholder="+91 98765 43210"
                  value={newMember.phone}
                  onChangeText={(text) => setNewMember({ ...newMember, phone: text })}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={{ marginBottom: 32 }}>
                <Text style={[globalStyles.smallText, { fontWeight: '500', marginBottom: 8 }]}>Email (Optional)</Text>
                <TextInput
                  style={globalStyles.input}
                  placeholder="email@example.com"
                  value={newMember.email}
                  onChangeText={(text) => setNewMember({ ...newMember, email: text })}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <TouchableOpacity
                style={[globalStyles.primaryButton, { marginBottom: 16 }]}
                onPress={handleAddMember}
              >
                <Text style={globalStyles.primaryButtonText}>Add Member</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}