import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

interface Job {
  id: string;
  service: string;
  customer: string;
  phone: string;
  address: string;
  scheduledDate: string;
  scheduledTime: string;
  amount: string;
  status: string;
  urgency: string;
  description: string;
  customerRating: number;
  totalCustomerBookings: number;
  estimatedDuration: string;
  requiredTools: string[];
  jobType: string;
  createdAt: string;
}

export default function JobsScreen() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('pending');
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const jobs: Job[] = [
    {
      id: 'UC001',
      service: 'AC Repair & Service',
      customer: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      address: 'Apartment 401, Prestige Towers, Koramangala 5th Block, Bangalore - 560095',
      scheduledDate: '2024-01-15',
      scheduledTime: '2:30 PM - 4:30 PM',
      amount: '₹1,200',
      status: 'pending',
      urgency: 'medium',
      description: 'AC not cooling properly. Strange noise coming from outdoor unit. Last service was 8 months ago.',
      customerRating: 4.5,
      totalCustomerBookings: 12,
      estimatedDuration: '2 hours',
      requiredTools: ['Screwdriver Set', 'Multimeter', 'Gas Refill Kit'],
      jobType: 'Repair',
      createdAt: '2024-01-14T10:30:00Z'
    },
    {
      id: 'UC002',
      service: 'Plumbing Services',
      customer: 'Priya Sharma',
      phone: '+91 97654 32109',
      address: 'House No. 25, Brigade Gardens, Whitefield, Bangalore - 560066',
      scheduledDate: '2024-01-15',
      scheduledTime: '4:00 PM - 6:00 PM',
      amount: '₹800',
      status: 'accepted',
      urgency: 'high',
      description: 'Kitchen sink blocked. Water backing up. Urgent repair needed.',
      customerRating: 4.2,
      totalCustomerBookings: 8,
      estimatedDuration: '1.5 hours',
      requiredTools: ['Pipe Wrench', 'Drain Snake', 'Plunger'],
      jobType: 'Emergency',
      createdAt: '2024-01-14T14:20:00Z'
    },
    {
      id: 'UC003',
      service: 'Electrical Work',
      customer: 'Amit Singh',
      phone: '+91 96543 21098',
      address: 'Plot 15, HSR Layout, Sector 2, Bangalore - 560102',
      scheduledDate: '2024-01-14',
      scheduledTime: '10:00 AM - 12:00 PM',
      amount: '₹1,500',
      status: 'completed',
      urgency: 'low',
      description: 'Install new ceiling fan in bedroom. Wiring already done.',
      customerRating: 4.8,
      totalCustomerBookings: 15,
      estimatedDuration: '1 hour',
      requiredTools: ['Drill Machine', 'Screwdriver', 'Wire Stripper'],
      jobType: 'Installation',
      createdAt: '2024-01-13T09:15:00Z'
    }
  ];

  const tabs = ['all', 'pending', 'accepted', 'completed'];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return { ...globalStyles.statusBadge, ...globalStyles.statusPending };
      case 'accepted':
        return { ...globalStyles.statusBadge, ...globalStyles.statusAccepted };
      case 'completed':
        return { ...globalStyles.statusBadge, ...globalStyles.statusCompleted };
      default:
        return { ...globalStyles.statusBadge, backgroundColor: colors.gray100 };
    }
  };

  const getStatusTextStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return globalStyles.statusTextPending;
      case 'accepted':
        return globalStyles.statusTextAccepted;
      case 'completed':
        return globalStyles.statusTextCompleted;
      default:
        return { ...globalStyles.statusTextPending, color: colors.gray600 };
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return colors.red500;
      case 'medium': return colors.yellow500;
      case 'low': return colors.green500;
      default: return colors.gray500;
    }
  };

  const filteredJobs = jobs.filter(job => {
    if (activeTab === 'all') return true;
    return job.status === activeTab;
  });

  const selectedJob = jobs.find(job => job.id === showDetails);

  const handleCallCustomer = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const renderJobCard = (job: Job) => (
    <View key={job.id} style={[globalStyles.card, { marginBottom: 12 }]}>
      <View style={[globalStyles.rowBetween, { marginBottom: 12 }]}>
        <View style={{ flex: 1 }}>
          <View style={[globalStyles.row, { marginBottom: 4 }]}>
            <Text style={[globalStyles.bodyText, { fontWeight: '600', flex: 1 }]}>{job.service}</Text>
            <View style={getStatusStyle(job.status)}>
              <Text style={getStatusTextStyle(job.status)}>{job.status}</Text>
            </View>
          </View>
          <Text style={[globalStyles.smallText, { marginBottom: 8 }]}>Job ID: {job.id}</Text>
          <View style={globalStyles.row}>
            <View style={[globalStyles.row, { marginRight: 16 }]}>
              <Ionicons name="time-outline" size={14} color={colors.gray500} />
              <Text style={[globalStyles.smallText, { marginLeft: 4 }]}>{job.scheduledTime}</Text>
            </View>
            <View style={globalStyles.row}>
              <Ionicons name="alert-circle-outline" size={14} color={getUrgencyColor(job.urgency)} />
              <Text style={[globalStyles.smallText, { marginLeft: 4, color: getUrgencyColor(job.urgency) }]}>
                {job.urgency}
              </Text>
            </View>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={[globalStyles.title, { fontSize: 18, marginBottom: 4 }]}>{job.amount}</Text>
          <TouchableOpacity onPress={() => setShowDetails(job.id)}>
            <Text style={[globalStyles.smallText, { color: colors.blue500, fontWeight: '500' }]}>
              View Details
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ borderTopWidth: 1, borderTopColor: colors.gray100, paddingTop: 12 }}>
        <View style={[globalStyles.rowBetween, { marginBottom: 12 }]}>
          <View style={globalStyles.row}>
            <View style={[globalStyles.iconContainerSmall, { backgroundColor: colors.blue100 }]}>
              <Ionicons name="person-outline" size={16} color={colors.blue600} />
            </View>
            <View style={{ marginLeft: 8 }}>
              <Text style={[globalStyles.smallText, { fontWeight: '500', color: colors.gray900 }]}>
                {job.customer}
              </Text>
              <View style={globalStyles.row}>
                <Ionicons name="star" size={12} color={colors.yellow500} />
                <Text style={[globalStyles.captionText, { marginLeft: 4 }]}>
                  {job.customerRating} • {job.totalCustomerBookings} bookings
                </Text>
              </View>
            </View>
          </View>
          <View style={globalStyles.row}>
            <Ionicons name="location-outline" size={12} color={colors.gray500} />
            <Text style={[globalStyles.captionText, { marginLeft: 4 }]}>
              {job.address.split(',').slice(-2).join(',')}
            </Text>
          </View>
        </View>

        {job.status === 'pending' && (
          <View style={[globalStyles.row, { marginTop: 12 }]}>
            <TouchableOpacity style={[globalStyles.secondaryButton, { flex: 1, marginRight: 8 }]}>
              <Text style={[globalStyles.secondaryButtonText, { color: colors.red600 }]}>Decline</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[globalStyles.primaryButton, { flex: 1, marginLeft: 8 }]}>
              <Text style={globalStyles.primaryButtonText}>Accept Job</Text>
            </TouchableOpacity>
          </View>
        )}

        {job.status === 'accepted' && (
          <View style={[globalStyles.row, { marginTop: 12 }]}>
            <TouchableOpacity 
              style={[globalStyles.secondaryButton, { flex: 1, marginRight: 8 }]}
              onPress={() => handleCallCustomer(job.phone)}
            >
              <Text style={globalStyles.secondaryButtonText}>Call Customer</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[globalStyles.primaryButton, { flex: 1, marginLeft: 8, backgroundColor: colors.green500 }]}>
              <Text style={globalStyles.primaryButtonText}>Start Job</Text>
            </TouchableOpacity>
          </View>
        )}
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
            <Text style={globalStyles.headerTitle}>Job Requests</Text>
            <Text style={globalStyles.headerSubtitle}>{filteredJobs.length} jobs</Text>
          </View>
        </View>
        <TouchableOpacity style={globalStyles.iconContainer}>
          <Ionicons name="filter-outline" size={24} color={colors.gray600} />
        </TouchableOpacity>
      </View>

      {/* Tab Switcher */}
      <View style={[globalStyles.padding, { backgroundColor: colors.white }]}>
        <View style={{
          flexDirection: 'row',
          backgroundColor: colors.gray100,
          borderRadius: 12,
          padding: 4,
          marginBottom: 16,
        }}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                flex: 1,
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 8,
                backgroundColor: activeTab === tab ? colors.white : 'transparent',
                alignItems: 'center',
              }}
            >
              <Text style={{
                fontSize: 14,
                fontWeight: '500',
                color: activeTab === tab ? colors.blue600 : colors.gray500,
                textTransform: 'capitalize',
              }}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Job Stats */}
        <View style={[globalStyles.row, { justifyContent: 'space-around', marginBottom: 16 }]}>
          <View style={[globalStyles.cardSmall, { alignItems: 'center', flex: 1, marginRight: 8 }]}>
            <Text style={[globalStyles.title, { fontSize: 18, color: colors.yellow600 }]}>1</Text>
            <Text style={globalStyles.captionText}>Pending</Text>
          </View>
          <View style={[globalStyles.cardSmall, { alignItems: 'center', flex: 1, marginHorizontal: 4 }]}>
            <Text style={[globalStyles.title, { fontSize: 18, color: colors.blue600 }]}>1</Text>
            <Text style={globalStyles.captionText}>Active</Text>
          </View>
          <View style={[globalStyles.cardSmall, { alignItems: 'center', flex: 1, marginLeft: 8 }]}>
            <Text style={[globalStyles.title, { fontSize: 18, color: colors.green600 }]}>1</Text>
            <Text style={globalStyles.captionText}>Completed</Text>
          </View>
        </View>
      </View>

      {/* Jobs List */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={[globalStyles.padding, globalStyles.bottomTabsSpacing]}>
        {filteredJobs.length > 0 ? (
          filteredJobs.map(renderJobCard)
        ) : (
          <View style={[globalStyles.center, { paddingVertical: 48 }]}>
            <Ionicons name="briefcase-outline" size={48} color={colors.gray300} style={{ marginBottom: 16 }} />
            <Text style={[globalStyles.bodyText, { marginBottom: 8 }]}>No jobs found</Text>
            <Text style={globalStyles.smallText}>Check back later for new job requests</Text>
          </View>
        )}
      </ScrollView>

      {/* Job Details Modal */}
      <Modal
        visible={!!showDetails}
        animationType="slide"
        transparent
        onRequestClose={() => setShowDetails(null)}
      >
        <View style={globalStyles.modalOverlay}>
          <View style={globalStyles.modalContainer}>
            <View style={globalStyles.modalHeader}>
              <Text style={globalStyles.modalTitle}>Job Details</Text>
              <TouchableOpacity 
                onPress={() => setShowDetails(null)}
                style={[globalStyles.iconContainerSmall, { backgroundColor: colors.gray100 }]}
              >
                <Ionicons name="close" size={20} color={colors.gray600} />
              </TouchableOpacity>
            </View>

            {selectedJob && (
              <ScrollView style={globalStyles.modalContent} showsVerticalScrollIndicator={false}>
                {/* Job Header */}
                <View style={[globalStyles.card, { backgroundColor: colors.gray50, marginBottom: 24 }]}>
                  <View style={[globalStyles.rowBetween, { marginBottom: 16 }]}>
                    <Text style={[globalStyles.subtitle, { fontSize: 18 }]}>{selectedJob.service}</Text>
                    <View style={getStatusStyle(selectedJob.status)}>
                      <Text style={getStatusTextStyle(selectedJob.status)}>{selectedJob.status}</Text>
                    </View>
                  </View>
                  
                  <View style={[globalStyles.grid2, { marginBottom: 0 }]}>
                    <View style={globalStyles.gridItem2}>
                      <Text style={[globalStyles.smallText, { marginBottom: 4 }]}>Job ID</Text>
                      <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{selectedJob.id}</Text>
                    </View>
                    <View style={globalStyles.gridItem2}>
                      <Text style={[globalStyles.smallText, { marginBottom: 4 }]}>Amount</Text>
                      <Text style={[globalStyles.title, { fontSize: 18, color: colors.green600 }]}>{selectedJob.amount}</Text>
                    </View>
                    <View style={globalStyles.gridItem2}>
                      <Text style={[globalStyles.smallText, { marginBottom: 4 }]}>Duration</Text>
                      <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{selectedJob.estimatedDuration}</Text>
                    </View>
                    <View style={globalStyles.gridItem2}>
                      <Text style={[globalStyles.smallText, { marginBottom: 4 }]}>Type</Text>
                      <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{selectedJob.jobType}</Text>
                    </View>
                  </View>
                </View>

                {/* Customer Information */}
                <View style={{ marginBottom: 24 }}>
                  <Text style={[globalStyles.subtitle, { marginBottom: 12 }]}>Customer Information</Text>
                  <View style={[globalStyles.card, { borderWidth: 1, borderColor: colors.gray200 }]}>
                    <View style={[globalStyles.row, { marginBottom: 12 }]}>
                      <View style={[globalStyles.iconContainer, { backgroundColor: colors.blue100 }]}>
                        <Ionicons name="person-outline" size={20} color={colors.blue600} />
                      </View>
                      <View style={{ marginLeft: 12 }}>
                        <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 4 }]}>
                          {selectedJob.customer}
                        </Text>
                        <View style={globalStyles.row}>
                          <Ionicons name="star" size={14} color={colors.yellow500} />
                          <Text style={[globalStyles.smallText, { marginLeft: 4 }]}>
                            {selectedJob.customerRating} • {selectedJob.totalCustomerBookings} previous bookings
                          </Text>
                        </View>
                      </View>
                    </View>
                    
                    <View style={{ marginBottom: 8 }}>
                      <View style={[globalStyles.row, { marginBottom: 8 }]}>
                        <Ionicons name="call-outline" size={16} color={colors.gray400} />
                        <Text style={[globalStyles.smallText, { marginLeft: 8 }]}>{selectedJob.phone}</Text>
                      </View>
                      <View style={globalStyles.row}>
                        <Ionicons name="location-outline" size={16} color={colors.gray400} />
                        <Text style={[globalStyles.smallText, { marginLeft: 8, flex: 1 }]}>{selectedJob.address}</Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Schedule */}
                <View style={{ marginBottom: 24 }}>
                  <Text style={[globalStyles.subtitle, { marginBottom: 12 }]}>Schedule</Text>
                  <View style={[globalStyles.card, { borderWidth: 1, borderColor: colors.gray200 }]}>
                    <View style={globalStyles.grid2}>
                      <View style={globalStyles.gridItem2}>
                        <View style={[globalStyles.row, { marginBottom: 4 }]}>
                          <Ionicons name="calendar-outline" size={16} color={colors.gray400} />
                          <Text style={[globalStyles.smallText, { marginLeft: 4 }]}>Date</Text>
                        </View>
                        <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>
                          {new Date(selectedJob.scheduledDate).toLocaleDateString('en-IN', { 
                            weekday: 'short', 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </Text>
                      </View>
                      <View style={globalStyles.gridItem2}>
                        <View style={[globalStyles.row, { marginBottom: 4 }]}>
                          <Ionicons name="time-outline" size={16} color={colors.gray400} />
                          <Text style={[globalStyles.smallText, { marginLeft: 4 }]}>Time</Text>
                        </View>
                        <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{selectedJob.scheduledTime}</Text>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Problem Description */}
                <View style={{ marginBottom: 24 }}>
                  <Text style={[globalStyles.subtitle, { marginBottom: 12 }]}>Problem Description</Text>
                  <View style={[globalStyles.card, { borderWidth: 1, borderColor: colors.gray200 }]}>
                    <Text style={globalStyles.bodyText}>{selectedJob.description}</Text>
                  </View>
                </View>

                {/* Required Tools */}
                <View style={{ marginBottom: 32 }}>
                  <Text style={[globalStyles.subtitle, { marginBottom: 12 }]}>Required Tools</Text>
                  <View style={[globalStyles.card, { borderWidth: 1, borderColor: colors.gray200 }]}>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                      {selectedJob.requiredTools.map((tool, index) => (
                        <View key={index} style={[globalStyles.statusBadge, { backgroundColor: colors.blue100, margin: 4 }]}>
                          <Text style={[globalStyles.statusTextAccepted, { fontSize: 14 }]}>{tool}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={[globalStyles.row, { marginBottom: 32 }]}>
                  <TouchableOpacity 
                    style={[globalStyles.secondaryButton, { flex: 1, marginRight: 12 }]}
                    onPress={() => handleCallCustomer(selectedJob.phone)}
                  >
                    <View style={globalStyles.row}>
                      <Ionicons name="call-outline" size={16} color={colors.gray600} />
                      <Text style={[globalStyles.secondaryButtonText, { marginLeft: 8 }]}>Call Customer</Text>
                    </View>
                  </TouchableOpacity>
                  
                  {selectedJob.status === 'pending' && (
                    <TouchableOpacity style={[globalStyles.primaryButton, { flex: 1, marginLeft: 12 }]}>
                      <Text style={globalStyles.primaryButtonText}>Accept Job</Text>
                    </TouchableOpacity>
                  )}
                  
                  {selectedJob.status === 'accepted' && (
                    <TouchableOpacity style={[globalStyles.primaryButton, { flex: 1, marginLeft: 12, backgroundColor: colors.green500 }]}>
                      <Text style={globalStyles.primaryButtonText}>Start Job</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}