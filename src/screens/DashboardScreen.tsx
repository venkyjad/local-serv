import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

export default function DashboardScreen() {
  const navigation = useNavigation();

  const jobStats = [
    { title: 'Total Jobs', value: '24', change: '+12%', icon: 'briefcase-outline' },
    { title: 'Unassigned Jobs', value: '3', change: '', icon: 'time-outline' },
    { title: 'Assigned Jobs', value: '12', change: '', icon: 'checkmark-outline' }
  ];

  const performanceStats = [
    { title: 'Revenue', value: 'AED 8,450', change: '+8%', icon: 'trending-up-outline' },
    { title: 'P&L', value: 'AED 2,150', change: '+15%', icon: 'cash-outline' }
  ];

  const recentJobs = [
    { id: '1', service: 'AC Repair', customer: 'Rajesh Kumar', location: 'Koramangala', time: '2:30 PM', status: 'pending', amount: '₹1,200' },
    { id: '2', service: 'Plumbing', customer: 'Priya Sharma', location: 'Whitefield', time: '4:00 PM', status: 'accepted', amount: '₹800' },
    { id: '3', service: 'Electrical Work', customer: 'Amit Singh', location: 'HSR Layout', time: '10:00 AM', status: 'completed', amount: '₹1,500' }
  ];

  const quickActions = [
    { title: 'KYC Status', desc: 'Complete verification', screen: 'Onboarding', icon: 'person-add-outline', color: colors.blue500 },
    { title: 'Team Members', desc: 'Manage your team', screen: 'Team', icon: 'people-outline', color: colors.green500 },
    { title: 'Service Mapping', desc: 'Assign services', screen: 'Services', icon: 'settings-outline', color: colors.purple500 },
    { title: 'Payout Summary', desc: 'View earnings', screen: 'Payouts', icon: 'wallet-outline', color: colors.orange500 }
  ];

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

  return (
    <SafeAreaView style={globalStyles.container}>
      {/* Header */}
      <View style={globalStyles.header}>
        <TouchableOpacity 
          style={globalStyles.row}
          onPress={() => navigation.navigate('Profile' as never)}
        >
          <View style={[globalStyles.iconContainer, { backgroundColor: colors.blue500 }]}>
            <Ionicons name="person-outline" size={20} color={colors.white} />
          </View>
          <View style={{ marginLeft: 12 }}>
            <Text style={globalStyles.headerTitle}>Good morning!</Text>
            <Text style={globalStyles.headerSubtitle}>Ravi Services</Text>
          </View>
        </TouchableOpacity>
        <View style={globalStyles.row}>
          <TouchableOpacity 
            style={globalStyles.iconContainer}
            onPress={() => navigation.navigate('Notifications' as never)}
          >
            <Ionicons name="notifications-outline" size={24} color={colors.gray600} />
          </TouchableOpacity>
          <View style={[globalStyles.iconContainerSmall, { backgroundColor: colors.red500, marginLeft: 8 }]}>
            <Text style={{ color: colors.white, fontSize: 12, fontWeight: '500' }}>3</Text>
          </View>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={[globalStyles.padding, globalStyles.bottomTabsSpacing]}>
        {/* Job Overview */}
        <View style={{ marginBottom: 24 }}>
          <Text style={[globalStyles.subtitle, { marginBottom: 16 }]}>Job Overview</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {jobStats.map((stat, index) => (
              <View key={index} style={[globalStyles.cardSmall, { flex: 1, marginRight: index < jobStats.length - 1 ? 8 : 0, marginBottom: 16 }]}>
                <View style={[globalStyles.rowBetween, { marginBottom: 8 }]}>
                  <Ionicons name={stat.icon as any} size={20} color={colors.blue500} />
                  {stat.change ? (
                    <View style={[globalStyles.statusBadge, { backgroundColor: colors.green100 }]}>
                      <Text style={[globalStyles.statusTextCompleted, { fontSize: 10 }]}>
                        {stat.change}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Text style={[globalStyles.title, { fontSize: 20, marginBottom: 4 }]}>{stat.value}</Text>
                <Text style={globalStyles.smallText}>{stat.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Monthly Performance */}
        <View style={{ marginBottom: 24 }}>
          <Text style={[globalStyles.subtitle, { marginBottom: 16 }]}>Monthly Performance</Text>
          <View style={globalStyles.grid2}>
            {performanceStats.map((stat, index) => (
              <View key={index} style={[globalStyles.cardSmall, globalStyles.gridItem2, { marginBottom: 16 }]}>
                <View style={[globalStyles.rowBetween, { marginBottom: 8 }]}>
                  <Ionicons name={stat.icon as any} size={20} color={colors.blue500} />
                  <View style={[globalStyles.statusBadge, { backgroundColor: colors.green100 }]}>
                    <Text style={[globalStyles.statusTextCompleted, { fontSize: 10 }]}>
                      {stat.change}
                    </Text>
                  </View>
                </View>
                <Text style={[globalStyles.title, { fontSize: 20, marginBottom: 4 }]}>{stat.value}</Text>
                <Text style={globalStyles.smallText}>{stat.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        {/* <View style={{ marginBottom: 24 }}>
          <Text style={[globalStyles.subtitle, { marginBottom: 16 }]}>Quick Actions</Text>
          <View style={globalStyles.grid2}>
            {quickActions.map((action, index) => (
              <TouchableOpacity 
                key={index} 
                style={[globalStyles.cardSmall, globalStyles.gridItem2, globalStyles.center, { marginBottom: 12 }]}
                onPress={() => {
                  if (action.screen === 'Onboarding') {
                    navigation.navigate('Onboarding' as never);
                  }
                  // Add other navigation cases as needed
                }}
              >
                <View style={[globalStyles.iconContainer, { backgroundColor: action.color, marginBottom: 12 }]}>
                  <Ionicons name={action.icon as any} size={20} color={colors.white} />
                </View>
                <Text style={[globalStyles.smallText, { fontWeight: '500', color: colors.gray900, marginBottom: 4 }]}>
                  {action.title}
                </Text>
                <Text style={[globalStyles.captionText, { textAlign: 'center' }]}>{action.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View> */}

        {/* Recent Jobs */}
        <View>
          <View style={[globalStyles.rowBetween, { marginBottom: 16 }]}>
            <Text style={globalStyles.subtitle}>Recent Jobs</Text>
            <TouchableOpacity>
              <Text style={[globalStyles.smallText, { color: colors.blue500, fontWeight: '500' }]}>View all</Text>
            </TouchableOpacity>
          </View>
          
          {recentJobs.map((job) => (
            <View key={job.id} style={[globalStyles.card, { marginBottom: 12 }]}>
              <View style={[globalStyles.rowBetween, { marginBottom: 8 }]}>
                <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{job.service}</Text>
                <View style={getStatusStyle(job.status)}>
                  <Text style={getStatusTextStyle(job.status)}>{job.status}</Text>
                </View>
              </View>
              
              <View style={[globalStyles.rowBetween, { marginBottom: 8 }]}>
                <Text style={globalStyles.smallText}>{job.customer}</Text>
                <Text style={[globalStyles.bodyText, { fontWeight: '500' }]}>{job.amount}</Text>
              </View>
              
              <View style={globalStyles.rowBetween}>
                <View style={globalStyles.row}>
                  <Ionicons name="location-outline" size={12} color={colors.gray400} />
                  <Text style={[globalStyles.captionText, { marginLeft: 4 }]}>{job.location}</Text>
                </View>
                <View style={globalStyles.row}>
                  <Ionicons name="time-outline" size={12} color={colors.gray400} />
                  <Text style={[globalStyles.captionText, { marginLeft: 4 }]}>{job.time}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}