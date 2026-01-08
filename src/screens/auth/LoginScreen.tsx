import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Linking,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import * as AppleAuthentication from 'expo-apple-authentication';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch } from '../../store/hooks';
import { setPhoneNumber, setLoading } from '../../store/slices/authSlice';
import { validatePhoneNumber } from '../../utils/validation';
import { Colors } from '../../constants/colors';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';

type LoginNavProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const StripeOverlay: React.FC = () => {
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
              },
            ]}
          />
        );
      })}
      <View style={stripeStyles.highlightTop} />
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
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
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

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginNavProp>();
  const dispatch = useAppDispatch();
  const [mobile, setMobile] = useState<string>('');
  const [countryCode] = useState<string>('+91');
  const [error, setError] = useState<string>('');

  const handleLogin = () => {
    setError('');
    
    if (!mobile.trim()) {
      setError('Please enter your mobile number');
      return;
    }

    if (!validatePhoneNumber(mobile, countryCode)) {
      setError('Please enter a valid mobile number');
      return;
    }

    dispatch(setPhoneNumber({ phone: mobile, countryCode }));
    navigation.navigate('OTP');
  };

  const handleGoogleSignIn = async () => {
    dispatch(setLoading(true));
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigation.navigate('OTP');
    } catch (e) {
      console.error('Google Sign-In Error:', e);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleAppleSignIn = async () => {
    if (Platform.OS !== 'ios') {
      return;
    }

    dispatch(setLoading(true));
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      console.log('Apple Sign-In Success:', credential);
      navigation.navigate('OTP');
    } catch (e: any) {
      if (e.code !== 'ERR_CANCELED') {
        console.error('Apple Sign-In Error:', e);
      }
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleTermsPress = () => {
    Linking.openURL('https://example.com/terms');
  };

  const handlePrivacyPress = () => {
    Linking.openURL('https://example.com/privacy');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      
      <SafeAreaView style={styles.header} edges={['top']}>
        <View style={styles.headerContent}>
          <Text style={styles.logo}>Near Basket</Text>
          <Text style={styles.tagline}>Get Your Item At Doorstep</Text>
        </View>
      </SafeAreaView>

      <SafeAreaView style={styles.contentWrapper} edges={['bottom']}>
        <View style={styles.content}>
          <Text style={styles.title}>Enter Your Mobile Number</Text>

          <View style={styles.inputWrapper}>
            <View style={styles.inputLabelContainer}>
              <Text style={styles.inputLabel}>Mobile number</Text>
            </View>
            <View style={styles.phoneInput}>
              <Text style={styles.countryCode}>{countryCode}</Text>
              <View style={styles.separator} />
              <TextInput
                style={styles.phoneInputField}
                placeholder="Enter your number"
                placeholderTextColor={Colors.textLight}
                keyboardType="number-pad"
                maxLength={10}
                value={mobile}
                onChangeText={(text) => {
                  const numericText = text.replace(/[^0-9]/g, '');
                  setMobile(numericText);
                  setError('');
                }}
              />
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </View>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            activeOpacity={0.9}
          >
            <StripeOverlay />
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or sign in with</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialContainer}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={handleGoogleSignIn}
              activeOpacity={0.7}
            >
              <View style={styles.googleIconContainer}>
                <Ionicons name="logo-google" size={28} />
              </View>
            </TouchableOpacity>

            {Platform.OS === 'ios' && (
              <TouchableOpacity
                style={styles.socialButton}
                onPress={handleAppleSignIn}
                activeOpacity={0.7}
              >
                <Ionicons name="logo-apple" size={24} color={Colors.black} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.legalContainer}>
          <Text style={styles.legalText}>
            By clicking "Sign Up" you agree to{' '}
            <Text style={styles.legalLink} onPress={handleTermsPress}>
              Term of Use
            </Text>{' '}
            and{' '}
            <Text style={styles.legalLink} onPress={handlePrivacyPress}>
              Privacy Policy
            </Text>
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingBottom: Spacing.xxl * 1.5,
    minHeight: 260,
    maxHeight: 280,
    justifyContent: 'center',
  },
  headerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
  logo: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.white,
    textShadowColor: Colors.black,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
    marginBottom: Spacing.md,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: FontSizes.base,
    color: Colors.white,
    fontStyle: 'italic',
    letterSpacing: 0.5,
    opacity: 0.95,
  },
  contentWrapper: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    maxHeight: '65%',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.lg,
    textAlign: 'left',
    letterSpacing: 0.3,
  },
  inputWrapper: {
    marginBottom: Spacing.lg,
    position: 'relative',
    marginTop: Spacing.md,
  },
  inputLabelContainer: {
    position: 'absolute',
    top: -12,
    left: Spacing.lg,
    zIndex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm,
  },
  inputLabel: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '500',
  },
  phoneInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 12,
    backgroundColor: Colors.white,
    paddingHorizontal: Spacing.lg,
    height: 56,
    paddingVertical: 0,
  },
  countryCode: {
    fontSize: FontSizes.base,
    color: Colors.text,
    fontWeight: '600',
    marginRight: Spacing.md,
  },
  separator: {
    width: 1.5,
    height: 32,
    backgroundColor: Colors.border,
    marginRight: Spacing.md,
  },
  phoneInputField: {
    flex: 1,
    fontSize: FontSizes.base,
    color: Colors.text,
    paddingVertical: 0,
  },
  errorText: {
    fontSize: FontSizes.xs,
    color: Colors.error,
    marginTop: Spacing.xs,
    paddingLeft: Spacing.sm,
  },
  loginButton: {
    backgroundColor: Colors.primary,
    borderRadius: 30,
    height: 56,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: Spacing.md + 2,
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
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
  loginButtonText: {
    fontSize: FontSizes.lg + 2,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 1.2,
    zIndex: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 3,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    marginHorizontal: Spacing.md,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  socialButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'visible',
  },
  googleIconContainer: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legalContainer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    marginTop: 'auto',
  },
  legalText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  legalLink: {
    fontWeight: 'bold',
    color: Colors.text,
  },
});
