import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [showSettings, setShowSettings] = useState(false);
  const [availableForJobs, setAvailableForJobs] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const profileData = {
    name: 'Ravi Kumar',
    businessName: 'Ravi Services',
    phone: '+91 98765 43210',
    email: 'ravi.services@email.com',
    address: 'HSR Layout, Bangalore - 560102',
    joinDate: 'June 2023',
    rating: 4.7,
    totalJobs: 247,
    yearsExperience: 8,
    kycStatus: 'verified',
    profileCompletion: 95
  };

  const menuItems = [
    { icon: 'person-outline', title: 'Edit Profile', desc: 'Update your personal information', screen: 'EditProfile' },
    { icon: 'shield-checkmark-outline', title: 'KYC Status', desc: 'Verification complete', screen: 'Onboarding', badge: 'Verified' },
    { icon: 'people-outline', title: 'Team Management', desc: 'Manage your team members', screen: 'Team' },
    { icon: 'settings-outline', title: 'Service Settings', desc: 'Configure your services', screen: 'Services' },
    { icon: 'wallet-outline', title: 'Payment & Bank', desc: 'Manage payout methods', screen: 'Payouts' },
    { icon: 'notifications-outline', title: 'Notifications', desc: 'Push notification settings', screen: 'Notifications' },
    { icon: 'help-circle-outline', title: 'Help & Support', desc: 'Get help and contact support', screen: 'Support' },
    { icon: 'document-text-outline', title: 'Terms & Privacy', desc: 'Legal information', screen: 'Legal' },
  ];

  const achievements = [
    { icon: 'trophy-outline', title: 'Top Performer', desc: '95%+ job completion rate', color: colors.yellow100, iconColor: colors.yellow600 },
    { icon: 'star-outline', title: 'Highly Rated', desc: '4.7+ average rating', color: colors.blue100, iconColor: colors.blue600 },
    { icon: 'time-outline', title: 'On-Time Expert', desc: '98% punctuality rate', color: colors.green100, iconColor: colors.green600 }
  ];

  const handleMenuPress = (screen: string) => {
    if (screen === 'Onboarding') {
      navigation.navigate('Onboarding' as never);
    }
    // Add other navigation cases as needed
  };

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
            <Text style={globalStyles.headerTitle}>Profile</Text>
            <Text style={globalStyles.headerSubtitle}>Manage your account</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={globalStyles.iconContainer}
          onPress={() => setShowSettings(true)}
        >
          <Ionicons name="settings-outline" size={24} color={colors.gray600} />
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={[globalStyles.padding, globalStyles.bottomTabsSpacing]}>
        {/* Profile Header */}
        <View style={[globalStyles.card, { marginBottom: 24 }]}>
          <View style={[globalStyles.row, { marginBottom: 16 }]}>
            <View style={[
              globalStyles.iconContainer, 
              { width: 64, height: 64, backgroundColor: colors.blue100 }
            ]}>
              <Text style={{ color: colors.blue600, fontWeight: 'bold', fontSize: 20 }}>RK</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={[globalStyles.title, { fontSize: 20, marginBottom: 4 }]}>{profileData.name}</Text>
              <Text style={[globalStyles.bodyText, { color: colors.gray600, marginBottom: 8 }]}>
                {profileData.businessName}
              </Text>
              <View style={globalStyles.row}>
                <View style={[globalStyles.row, { marginRight: 8 }]}>
                  <Ionicons name="star" size={14} color={colors.yellow500} />
                  <Text style={[globalStyles.smallText, { fontWeight: '500', marginLeft: 4 }]}>
                    {profileData.rating}
                  </Text>
                </View>
                <Text style={globalStyles.smallText}>•</Text>
                <Text style={[globalStyles.smallText, { marginLeft: 8 }]}>
                  {profileData.totalJobs} jobs
                </Text>
                <Text style={[globalStyles.smallText, { marginHorizontal: 8 }]}>•</Text>
                <Text style={globalStyles.smallText}>{profileData.yearsExperience} years</Text>
              </View>
            </View>
            <View style={[globalStyles.statusBadge, { backgroundColor: colors.green100 }]}>
              <Text style={globalStyles.statusTextCompleted}>Active</Text>
            </View>
          </View>

          {/* Profile Completion */}
          <View style={{ marginBottom: 16 }}>
            <View style={[globalStyles.rowBetween, { marginBottom: 8 }]}>
              <Text style={[globalStyles.smallText, { fontWeight: '500' }]}>Profile Completion</Text>
              <Text style={[globalStyles.smallText, { fontWeight: 'bold', color: colors.blue600 }]}>
                {profileData.profileCompletion}%
              </Text>
            </View>
            <View style={{ width: '100%', height: 8, backgroundColor: colors.gray200, borderRadius: 4 }}>
              <View 
                style={{ 
                  width: `${profileData.profileCompletion}%`, 
                  height: 8, 
                  backgroundColor: colors.blue500, 
                  borderRadius: 4 
                }}
              />
            </View>
            <Text style={[globalStyles.captionText, { marginTop: 4 }]}>
              Complete your profile to get more job requests
            </Text>
          </View>

          {/* Contact Info */}
          <View style={globalStyles.grid2}>
            <View style={globalStyles.gridItem2}>
              <Text style={[globalStyles.smallText, { marginBottom: 4 }]}>Phone</Text>
              <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{profileData.phone}</Text>
            </View>
            <View style={globalStyles.gridItem2}>
              <Text style={[globalStyles.smallText, { marginBottom: 4 }]}>Member Since</Text>
              <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{profileData.joinDate}</Text>
            </View>
          </View>
        </View>

        {/* Achievements */}
        <View style={{ marginBottom: 24 }}>
          <Text style={[globalStyles.subtitle, { marginBottom: 12 }]}>Achievements</Text>
          {achievements.map((achievement, index) => (
            <View key={index} style={[globalStyles.card, globalStyles.row, { marginBottom: 12 }]}>
              <View style={[
                globalStyles.iconContainer, 
                { backgroundColor: achievement.color, marginRight: 12 }
              ]}>
                <Ionicons name={achievement.icon as any} size={20} color={achievement.iconColor} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 2 }]}>
                  {achievement.title}
                </Text>
                <Text style={globalStyles.smallText}>{achievement.desc}</Text>
              </View>
              <Ionicons name="medal-outline" size={24} color={colors.yellow500} />
            </View>
          ))}
        </View>

        {/* Menu Items */}
        <View style={{ marginBottom: 24 }}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={[globalStyles.card, globalStyles.row, { marginBottom: 8 }]}
              onPress={() => handleMenuPress(item.screen)}
            >
              <View style={[globalStyles.iconContainer, { backgroundColor: colors.gray100, marginRight: 12 }]}>
                <Ionicons name={item.icon as any} size={20} color={colors.gray600} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 2 }]}>
                  {item.title}
                </Text>
                <Text style={globalStyles.smallText}>{item.desc}</Text>
              </View>
              <View style={globalStyles.row}>
                {item.badge && (
                  <View style={[globalStyles.statusBadge, { backgroundColor: colors.green100, marginRight: 8 }]}>
                    <Text style={globalStyles.statusTextCompleted}>{item.badge}</Text>
                  </View>
                )}
                <Ionicons name="chevron-forward" size={20} color={colors.gray400} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={[
          globalStyles.secondaryButton, 
          { borderColor: colors.red200, marginBottom: 16 }
        ]}>
          <View style={globalStyles.row}>
            <Ionicons name="log-out-outline" size={20} color={colors.red600} />
            <Text style={[globalStyles.secondaryButtonText, { color: colors.red600, marginLeft: 8 }]}>
              Logout
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Settings Modal */}
      <Modal
        visible={showSettings}
        animationType="slide"
        transparent
        onRequestClose={() => setShowSettings(false)}
      >
        <View style={globalStyles.modalOverlay}>
          <View style={globalStyles.modalContainer}>
            <View style={globalStyles.modalHeader}>
              <Text style={globalStyles.modalTitle}>Settings</Text>
              <TouchableOpacity 
                onPress={() => setShowSettings(false)}
                style={[globalStyles.iconContainerSmall, { backgroundColor: colors.gray100 }]}
              >
                <Ionicons name="close" size={20} color={colors.gray600} />
              </TouchableOpacity>
            </View>

            <ScrollView style={globalStyles.modalContent} showsVerticalScrollIndicator={false}>
              <View style={{ marginBottom: 32 }}>
                <View style={[globalStyles.rowBetween, { marginBottom: 24 }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 4 }]}>
                      Available for Jobs
                    </Text>
                    <Text style={globalStyles.smallText}>Receive new job notifications</Text>
                  </View>
                  <Switch
                    value={availableForJobs}
                    onValueChange={setAvailableForJobs}
                    trackColor={{ false: colors.gray200, true: colors.blue500 }}
                    thumbColor={colors.white}
                  />
                </View>

                <View style={[globalStyles.rowBetween, { marginBottom: 24 }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 4 }]}>
                      Push Notifications
                    </Text>
                    <Text style={globalStyles.smallText}>Get notified about new jobs</Text>
                  </View>
                  <Switch
                    value={pushNotifications}
                    onValueChange={setPushNotifications}
                    trackColor={{ false: colors.gray200, true: colors.blue500 }}
                    thumbColor={colors.white}
                  />
                </View>

                <View style={[globalStyles.rowBetween, { marginBottom: 24 }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 4 }]}>
                      Dark Mode
                    </Text>
                    <Text style={globalStyles.smallText}>Switch to dark theme</Text>
                  </View>
                  <Switch
                    value={darkMode}
                    onValueChange={setDarkMode}
                    trackColor={{ false: colors.gray200, true: colors.blue500 }}
                    thumbColor={colors.white}
                  />
                </View>

                <View style={{ 
                  borderTopWidth: 1, 
                  borderTopColor: colors.gray200, 
                  paddingTop: 24, 
                  marginTop: 24 
                }}>
                  <Text style={[globalStyles.smallText, { marginBottom: 12 }]}>App Version</Text>
                  <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>
                    UrbanCompany Partner v2.4.1
                  </Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}