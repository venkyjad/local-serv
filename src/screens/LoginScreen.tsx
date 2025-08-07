import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from '../styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = () => {
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter your phone number');
      return;
    }

    if (phoneNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('OTPVerification' as never, { phoneNumber } as never);
    }, 1500);
  };

  const formatPhoneNumber = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    
    // Format as (555) 123-4567
    if (cleaned.length >= 6) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
    } else if (cleaned.length >= 3) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    } else {
      return cleaned;
    }
  };

  const handlePhoneChange = (text: string) => {
    const formatted = formatPhoneNumber(text);
    setPhoneNumber(formatted);
  };

  return (
    <SafeAreaView style={[globalStyles.container, { backgroundColor: colors.primary }]}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header Section */}
        <View style={{ flex: 0.6, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 }}>
          <View style={{
            width: 120,
            height: 120,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: 60,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 32,
          }}>
            <Ionicons name="construct-outline" size={64} color={colors.white} />
          </View>
          
          <Text style={{
            fontSize: 32,
            fontWeight: 'bold',
            color: colors.white,
            textAlign: 'center',
            marginBottom: 12,
          }}>
            LocalServv
          </Text>
          
          <Text style={{
            fontSize: 18,
            color: 'rgba(255, 255, 255, 0.8)',
            textAlign: 'center',
          }}>
            Your business, simplified
          </Text>
        </View>

        {/* Login Form Section */}
        <View style={{
          flex: 0.4,
          backgroundColor: colors.white,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingHorizontal: 24,
          paddingTop: 32,
          paddingBottom: 24,
        }}>
          <Text style={[globalStyles.title, { fontSize: 24, marginBottom: 8 }]}>
            Welcome Back
          </Text>
          
          <View style={{ marginBottom: 32 }}>
            <Text style={[globalStyles.bodyText, { fontWeight: '500', marginBottom: 12 }]}>
              Phone Number
            </Text>
            
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: colors.gray50,
              borderWidth: 1,
              borderColor: colors.gray200,
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 16,
            }}>
              <Ionicons name="phone-portrait-outline" size={20} color={colors.gray400} />
              <Text style={{
                marginLeft: 12,
                marginRight: 8,
                fontSize: 16,
                color: colors.gray600,
              }}>
                +1
              </Text>
              <TextInput
                style={{
                  flex: 1,
                  fontSize: 16,
                  color: colors.gray900,
                }}
                placeholder="(555) 123-4567"
                placeholderTextColor={colors.gray400}
                value={phoneNumber}
                onChangeText={handlePhoneChange}
                keyboardType="phone-pad"
                maxLength={14}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[
              globalStyles.primaryButton,
              {
                backgroundColor: colors.primary,
                paddingVertical: 16,
                marginBottom: 24,
                opacity: isLoading ? 0.7 : 1,
              }
            ]}
            onPress={handleContinue}
            disabled={isLoading}
          >
            <View style={globalStyles.row}>
              <Ionicons name="phone-portrait-outline" size={20} color={colors.white} />
              <Text style={[globalStyles.primaryButtonText, { marginLeft: 8, fontSize: 16 }]}>
                {isLoading ? 'Sending OTP...' : 'Continue with OTP'}
              </Text>
            </View>
          </TouchableOpacity>

          <Text style={{
            textAlign: 'center',
            fontSize: 14,
            color: colors.gray500,
            lineHeight: 20,
          }}>
            By continuing, you agree to our{' '}
            <Text style={{ color: colors.primary, textDecorationLine: 'underline' }}>
              Terms of Service
            </Text>
            {' '}and{' '}
            <Text style={{ color: colors.primary, textDecorationLine: 'underline' }}>
              Privacy Policy
            </Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}