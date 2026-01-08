import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { Ionicons } from '@expo/vector-icons';
import { FontSizes, BorderRadius, Spacing } from '../../constants/sizes';
import { Svg, Path, Circle, Rect, Ellipse } from 'react-native-svg';

type SplashNavProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashNavProp>();

  const handleContinue = () => {
    navigation.replace('Login');
  };

  // Optional: Auto-navigate after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      // Auto-navigate is optional, user can tap button instead
      // handleContinue();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#33A86B" />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Status Bar Icons */}
        <View style={styles.statusBar}>
          <Text style={styles.statusBarTime}>9:41</Text>
          <View style={styles.statusBarIcons}>
            <Ionicons name="cellular" size={16} color="#FFFFFF" style={styles.statusIcon} />
            <Ionicons name="wifi" size={16} color="#FFFFFF" style={styles.statusIcon} />
            <Ionicons name="battery-full" size={16} color="#FFFFFF" />
          </View>
        </View>

        {/* App Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.appIcon}>
            <Svg width={80} height={80} viewBox="0 0 80 80">
              {/* Basket Body - Teal Blue with 3D effect */}
              <Path
                d="M 18 40 L 18 58 L 62 58 L 62 40 Z"
                fill="#26A69A"
              />
              <Path
                d="M 18 40 L 62 40 L 62 58 L 18 58 Z"
                fill="#1E8E7F"
                opacity="0.6"
              />
              {/* Basket Holes - Three vertical ovals */}
              <Ellipse cx="28" cy="49" rx="5" ry="7" fill="#000000" opacity="0.5" />
              <Ellipse cx="40" cy="49" rx="5" ry="7" fill="#000000" opacity="0.5" />
              <Ellipse cx="52" cy="49" rx="5" ry="7" fill="#000000" opacity="0.5" />
              {/* Basket Handle - Golden Yellow */}
              <Path
                d="M 23 36 Q 40 24, 57 36"
                fill="none"
                stroke="#FFD700"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Handle Inner highlight */}
              <Path
                d="M 25 36 Q 40 26, 55 36"
                fill="none"
                stroke="#FFE55C"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Handle Connections - Silver/White Spheres */}
              <Circle cx="23" cy="36" r="4" fill="#FFFFFF" />
              <Circle cx="23" cy="36" r="2.5" fill="#E0E0E0" />
              <Circle cx="57" cy="36" r="4" fill="#FFFFFF" />
              <Circle cx="57" cy="36" r="2.5" fill="#E0E0E0" />
              {/* Basket Outline */}
              <Path
                d="M 18 40 L 18 58 L 62 58 L 62 40"
                fill="none"
                stroke="#155F54"
                strokeWidth="1.5"
              />
            </Svg>
          </View>
        </View>

        {/* App Name */}
        <Text style={styles.appName}>Near Basket</Text>

        {/* Tagline */}
        <Text style={styles.tagline}>Explore The Products.....</Text>

        {/* Continue Button */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-forward" size={24} color="#000000" />
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#33A86B',
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xl,
  },
  statusBar: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  statusBarTime: {
    fontSize: FontSizes.base,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  statusBarIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    marginRight: Spacing.xs,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  appIcon: {
    width: 120,
    height: 120,
    borderRadius: 26,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    // Glossy effect
    overflow: 'hidden',
  },
  appName: {
    fontSize: FontSizes.xxxl * 1.5,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: Spacing.xl,
    textShadowColor: '#000000',
    textShadowOffset: {
      width: 2,
      height: 2,
    },
    textShadowRadius: 4,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: FontSizes.lg,
    fontStyle: 'italic',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: Spacing.sm,
    opacity: 0.95,
  },
  continueButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#000000',
    marginTop: Spacing.xxxl,
    marginBottom: Spacing.xl,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});

