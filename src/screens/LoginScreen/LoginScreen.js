import React, { useMemo, useRef, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { routes, useTheme } from '../../constants';
import { PrimaryButton } from '../../components';
import styles from './LoginScreen.styles';
import StatusBar from '../../components/StatusBar';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const otpInputs = useRef([]);

  const { colors } = useTheme();

  const isPhoneValid = phone.replace(/\D/g, '').length === 10;
  const isOtpComplete = otpDigits.every(digit => digit.length === 1);

  const onRequestOtp = () => {
    if (!isPhoneValid) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setOtpSent(true);
  };

  const onVerifyOtp = () => {
    if (!isOtpComplete) {
      setError('Enter the 4-digit OTP');
      return;
    }
    setError('');
    navigation.replace(routes.MAIN);
  };

  const otpValue = useMemo(() => otpDigits.join(''), [otpDigits]);

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (digit && index < next.length - 1) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (index, key) => {
    if (key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  return (
     <SafeAreaView style={styles.container}>
        <StatusBar
          backgroundColor={colors.primary}
          barStyle="dark-content"
          translucent={false}
        />
        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
      
    <View style={[styles.screen, { backgroundColor: colors.primary }]}>
   

      <Image
        source={require('../../assets/img/iFuel-Logo.webp')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={[styles.title, { color: colors.white }]}>Welcome back</Text>
      <Text style={[styles.subtitle, { color: colors.white }]}>Login with OTP or Google</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>OTP Verification</Text>
        <Text style={styles.inputLabel}>Phone Number</Text>
        <View style={styles.phoneRow}>
          <View style={styles.countryCodeBox}>
            <Text style={styles.flag}>🇮🇳</Text>
            <Text style={styles.countryCode}>+91</Text>
          </View>
          <TextInput
            placeholder="Enter mobile number"
            placeholderTextColor="rgba(0,0,0,0.5)"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            style={styles.phoneInput}
          />
        </View>
        {!otpSent ? (
          <Text style={styles.helperText}>We’ll send a one-time code to this number.</Text>
        ) : null}

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {otpSent ? (
          <>
            <Text style={styles.dividerText}>Enter 4-digit OTP</Text>
            <View style={styles.otpRow}>
              {otpDigits.map((digit, index) => (
                <TextInput
                  key={`otp-${index}`}
                  ref={ref => {
                    otpInputs.current[index] = ref;
                  }}
                  style={styles.otpBox}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={value => handleOtpChange(index, value)}
                  onKeyPress={({ nativeEvent }) => handleOtpKeyPress(index, nativeEvent.key)}
                />
              ))}
            </View>
            <View style={styles.resendRow}>
              <Text style={styles.resendHint}>Didn’t receive OTP?</Text>
              <TouchableOpacity style={styles.resendButton} onPress={onRequestOtp}>
                <Text style={styles.resendButtonText}>Resend OTP</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : null}

        <PrimaryButton
          title={otpSent ? 'Verify & Continue' : 'Get OTP'}
          onPress={otpSent ? onVerifyOtp : onRequestOtp}
        />

        <TouchableOpacity style={styles.googleButton}>
          <View style={styles.googleIconCircle}>
            <Image
              source={require('../../assets/img/google.png')}
              style={styles.googleIconImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>
      </View>
    </View>
 </ScrollView>
 </SafeAreaView>
  );
};

export default LoginScreen;
