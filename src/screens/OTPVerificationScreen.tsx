import React, { useState, useRef, useEffect } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';

export default function OTPVerificationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const phoneNumber = (route.params as any)?.phoneNumber || '';
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(24);
  const [canResend, setCanResend] = useState(false);
  
  const inputRefs = useRef<TextInput[]>([]);

  useEffect(() => {
    // Start countdown timer
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (text: string, index: number) => {
    if (text.length > 1) {
      // Handle paste scenario
      const pastedOtp = text.slice(0, 6).split('');
      const newOtp = [...otp];
      pastedOtp.forEach((digit, i) => {
        if (index + i < 6) {
          newOtp[index + i] = digit;
        }
      });
      setOtp(newOtp);
      
      // Focus on the last filled input or next empty
      const nextIndex = Math.min(index + pastedOtp.length, 5);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpString = otp.join('');
    
    if (otpString.length !== 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit OTP');
      return;
    }

    setIsLoading(true);

    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      
      // For demo purposes, accept any 6-digit OTP
      if (otpString === '123456') {
        Alert.alert('Success', 'OTP verified successfully!', [
          { text: 'OK', onPress: () => navigation.navigate('MainTabs' as never) }
        ]);
      } else {
        // Still accept for demo, but show different message
        Alert.alert('Demo Mode', `OTP ${otpString} accepted for demo purposes!`, [
          { text: 'OK', onPress: () => navigation.navigate('MainTabs' as never) }
        ]);
      }
    }, 2000);
  };

  const handleResendOTP = () => {
    if (!canResend) return;
    
    setCanResend(false);
    setResendTimer(24);
    setOtp(['', '', '', '', '', '']);
    
    // Restart timer
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    Alert.alert('OTP Sent', 'A new OTP has been sent to your phone number');
  };

  const formatPhoneNumber = (phone: string) => {
    // Extract digits only and format
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length >= 10) {
      return `+${cleaned.slice(0, 1)} ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
    }
    return phone;
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={[globalStyles.header, { borderBottomWidth: 0 }]}>
          <TouchableOpacity 
            style={globalStyles.iconContainer}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.gray600} />
          </TouchableOpacity>
          <Text style={[globalStyles.headerTitle, { flex: 1, textAlign: 'center', marginRight: 40 }]}>
            Verify Phone
          </Text>
        </View>

        <View style={[globalStyles.padding, { flex: 1, justifyContent: 'center' }]}>
          {/* Icon */}
          <View style={{
            width: 120,
            height: 120,
            backgroundColor: colors.primary,
            borderRadius: 60,
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            marginBottom: 48,
          }}>
            <Ionicons name="chatbubble-outline" size={64} color={colors.white} />
          </View>

          {/* Title */}
          <Text style={[globalStyles.title, { textAlign: 'center', fontSize: 28, marginBottom: 16 }]}>
            Enter OTP
          </Text>

          {/* Description */}
          <Text style={[globalStyles.bodyText, { textAlign: 'center', marginBottom: 8 }]}>
            We sent a 6-digit code to
          </Text>
          <Text style={[globalStyles.bodyText, { textAlign: 'center', fontWeight: '600', marginBottom: 48 }]}>
            {formatPhoneNumber(phoneNumber)}
          </Text>

          {/* OTP Input */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 48,
            paddingHorizontal: 16,
          }}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  if (ref) inputRefs.current[index] = ref;
                }}
                style={{
                  width: 48,
                  height: 56,
                  borderWidth: 2,
                  borderColor: digit ? colors.primary : colors.gray200,
                  borderRadius: 12,
                  textAlign: 'center',
                  fontSize: 20,
                  fontWeight: '600',
                  color: colors.gray900,
                  backgroundColor: colors.white,
                }}
                value={digit}
                onChangeText={(text) => handleOtpChange(text, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="number-pad"
                maxLength={6} // Allow paste of full OTP
                selectTextOnFocus
              />
            ))}
          </View>

          {/* Verify Button */}
          <TouchableOpacity
            style={[
              globalStyles.primaryButton,
              {
                backgroundColor: colors.primary,
                paddingVertical: 16,
                marginBottom: 32,
                opacity: isLoading ? 0.7 : 1,
              }
            ]}
            onPress={handleVerify}
            disabled={isLoading}
          >
            <View style={globalStyles.row}>
              <Ionicons name="checkmark-circle-outline" size={20} color={colors.white} />
              <Text style={[globalStyles.primaryButtonText, { marginLeft: 8, fontSize: 16 }]}>
                {isLoading ? 'Verifying...' : 'Verify & Continue'}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Resend Section */}
          <View style={{ alignItems: 'center' }}>
            <Text style={[globalStyles.bodyText, { marginBottom: 16 }]}>
              Didn't receive the code?
            </Text>
            
            <TouchableOpacity 
              onPress={handleResendOTP}
              disabled={!canResend}
            >
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: canResend ? colors.primary : colors.gray400,
              }}>
                {canResend ? 'Resend OTP' : `Resend OTP (${resendTimer}s)`}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Demo Instructions */}
          <View style={{
            marginTop: 48,
            padding: 16,
            backgroundColor: colors.blue100,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.blue200,
          }}>
            <View style={globalStyles.row}>
              <Ionicons name="information-circle-outline" size={20} color={colors.blue600} />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={[globalStyles.smallText, { color: colors.blue900, fontWeight: '500' }]}>
                  Demo Mode
                </Text>
                <Text style={[globalStyles.captionText, { color: colors.blue700, marginTop: 4 }]}>
                  Enter any 6-digit code to continue. Try "123456" for best experience.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}