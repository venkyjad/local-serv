import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

export default function NotificationsScreen() {
  const navigation = useNavigation();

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
            <Text style={globalStyles.headerTitle}>Notifications</Text>
            <Text style={globalStyles.headerSubtitle}>Your recent notifications</Text>
          </View>
        </View>
      </View>

      <View style={[globalStyles.container, globalStyles.center, globalStyles.padding]}>
        <Ionicons name="notifications-outline" size={64} color={colors.gray300} style={{ marginBottom: 16 }} />
        <Text style={[globalStyles.title, { textAlign: 'center', marginBottom: 8 }]}>
          No Notifications
        </Text>
        <Text style={[globalStyles.bodyText, { textAlign: 'center' }]}>
          You'll see your notifications here when you receive them.
        </Text>
      </View>
    </SafeAreaView>
  );
}