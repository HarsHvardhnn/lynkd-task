import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setLoading } from '../../store/slices/authSlice';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';

type OTPNavProp = NativeStackNavigationProp<RootStackParamList, 'OTP'>;

const StripeOverlay: React.FC<{ color: string }> = ({ color }) => {
  return (
    <View style={stripeStyles.container}>
      {Array.from({ length: 15 }).map((_, index) => {
        const offset = index * 15;
        return (
          <View
            key={index}
            style={[
              stripeStyles.stripe,
              {
                top: -150 + offset,
                left: -150 + offset,
                backgroundColor: color,
              },
            ]}
          />
        );
      })}
      <View style={[stripeStyles.highlightTop, { backgroundColor: `${color}20` }]} />
      <View style={stripeStyles.highlightBottom} />
    </View>
  );
};

const stripeStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  stripe: {
    position: 'absolute',
    width: 1000,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    transform: [{ rotate: '45deg' }],
    borderRadius: 2,
  },
  highlightTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  highlightBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '30%',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
});

const OTPScreen: React.FC = () => {
  const navigation = useNavigation<OTPNavProp>();
  const dispatch = useAppDispatch();
  const { phoneNumber, countryCode } = useAppSelector((state) => state.auth);
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChangeText = (text: string, index: number) => {
    const numericText = text.replace(/[^0-9]/g, '');
    
    if (numericText.length > 0) {
      const newOtp = [...otp];
      newOtp[index] = numericText[numericText.length - 1];
      setOtp(newOtp);

      if (index < 3 && numericText.length > 0) {
        inputRefs.current[index + 1]?.focus();
        setFocusedIndex(index + 1);
      } else if (index === 3 && newOtp.every(digit => digit !== '')) {
        Keyboard.dismiss();
        handleVerify(newOtp.join(''));
      }
    } else {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
      setFocusedIndex(index - 1);
    }
  };

  const handleVerify = (otpValue?: string) => {
    const value = otpValue || otp.join('');
    if (value.length !== 4) {
      return;
    }

    dispatch(setLoading(true));
    
    setTimeout(() => {
      dispatch(setLoading(false));
      navigation.navigate('ED1');
    }, 1000);
  };

  const handleResend = () => {
    setOtp(['', '', '', '']);
    setFocusedIndex(0);
    inputRefs.current[0]?.focus();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color={Colors.text} />
          </TouchableOpacity>
          <View style={styles.headerRight} />
        </View>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <View style={styles.iconBackground}>
              <Ionicons name="shield-checkmark" size={32} color={Colors.white} />
            </View>
          </View>

          <Text style={styles.title}>OTP</Text>
          <Text style={styles.verificationText}>Verification</Text>

          <Text style={styles.instruction}>
            To verify your account, enter the 4 digit OTP code that we sent to your mobile number
          </Text>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                style={[
                  styles.otpInput,
                  focusedIndex === index && styles.otpInputFocused,
                ]}
                value={digit}
                onChangeText={(text) => handleChangeText(text, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                onFocus={() => setFocusedIndex(index)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
              />
            ))}
          </View>

          <TouchableOpacity
            style={styles.verifyButton}
            onPress={() => handleVerify()}
            activeOpacity={0.9}
            disabled={otp.some(digit => digit === '')}
          >
            <StripeOverlay color="rgba(255, 255, 255, 0.3)" />
            <Text style={styles.verifyButtonText}>Verify</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResend}
            activeOpacity={0.9}
          >
            <View style={stripeStyles.container}>
              {Array.from({ length: 12 }).map((_, index) => {
                const offset = index * 15;
                return (
                  <View
                    key={index}
                    style={[
                      stripeStyles.stripe,
                      {
                        top: -150 + offset,
                        left: -150 + offset,
                        backgroundColor: 'rgba(76, 175, 80, 0.15)',
                      },
                    ]}
                  />
                );
              })}
            </View>
            <Text style={styles.resendButtonText}>Resend OTP</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  headerRight: {
    width: 24,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl * -2,
  },
  iconContainer: {
    marginBottom: Spacing.lg,
  },
  iconBackground: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.xs,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  verificationText: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: Spacing.md,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  instruction: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    lineHeight: 20,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  otpInput: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.text,
  },
  otpInputFocused: {
    borderColor: Colors.primary,
    borderWidth: 3,
  },
  verifyButton: {
    backgroundColor: Colors.primary,
    borderRadius: 30,
    height: 56,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: Spacing.md + 2,
    marginBottom: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
    overflow: 'hidden',
    position: 'relative',
    borderBottomWidth: 3,
    borderBottomColor: 'rgba(0, 0, 0, 0.35)',
  },
  verifyButtonText: {
    fontSize: FontSizes.lg + 2,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 1.2,
    zIndex: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 3,
  },
  resendButton: {
    backgroundColor: Colors.white,
    borderRadius: 30,
    height: 56,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: Spacing.md + 2,
    borderWidth: 2,
    borderColor: Colors.primary,
    overflow: 'hidden',
    position: 'relative',
  },
  resendButtonText: {
    fontSize: FontSizes.lg + 2,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 1.2,
    zIndex: 10,
  },
});
