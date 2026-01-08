# Build Instructions for Near Basket Vendor App

This guide will help you build the app for distribution to your team.

## Prerequisites

1. **Node.js** (v18 or higher)
2. **Expo CLI** (will be installed via npx)
3. **EAS CLI** (for cloud builds) - Optional but recommended
4. **For iOS builds**: macOS with Xcode installed
5. **For Android builds**: Android Studio with Android SDK

## Build Options

### Option 1: EAS Build (Recommended - Cloud Builds)

EAS Build is Expo's cloud build service that builds your app in the cloud. No local setup required for iOS builds.

#### Setup EAS

1. **Install EAS CLI globally:**
```bash
npm install -g eas-cli
```

2. **Login to Expo account:**
```bash
eas login
```
(If you don't have an account, create one at https://expo.dev)

3. **Configure EAS Build:**
```bash
cd vendor-app-exam
eas build:configure
```

This will create an `eas.json` file with build profiles.

#### Build for Android (APK - for testing)

```bash
eas build --platform android --profile preview
```

This will:
- Build an APK file
- Upload it to Expo servers
- Provide a download link
- Takes ~15-20 minutes

#### Build for iOS (for testing)

```bash
eas build --platform ios --profile preview
```

**Note**: iOS builds require:
- Apple Developer account ($99/year)
- App Store Connect access
- Provisioning profiles

#### Build for Production

```bash
# Android (AAB for Play Store)
eas build --platform android --profile production

# iOS (IPA for App Store)
eas build --platform ios --profile production
```

### Option 2: Local Development Builds

#### Android APK Build (Local)

1. **Install Android Studio** and set up Android SDK

2. **Build the app:**
```bash
cd vendor-app-exam
npx expo run:android
```

This will:
- Generate native Android project
- Build APK locally
- Install on connected device/emulator

3. **Find the APK:**
The APK will be located at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

#### iOS Build (Local - macOS only)

1. **Install Xcode** from App Store

2. **Install CocoaPods:**
```bash
sudo gem install cocoapods
```

3. **Build the app:**
```bash
cd vendor-app-exam
npx expo run:ios
```

This will:
- Generate native iOS project
- Build and run on iOS Simulator
- Or build for device if connected

4. **Create IPA for distribution:**
- Open `ios/vendorappexam.xcworkspace` in Xcode
- Select "Any iOS Device" as target
- Product → Archive
- Distribute App → Ad Hoc or App Store

### Option 3: Expo Go (Quick Testing)

For quick testing without building:

1. **Start development server:**
```bash
npm start
```

2. **Share QR code** with team members

3. **Team members install Expo Go** app and scan QR code

**Limitations:**
- Requires internet connection
- Some native features may not work
- Not suitable for final review

## Recommended Build for Team Review

For sending to your team for review, I recommend:

### Android: EAS Build Preview APK
```bash
eas build --platform android --profile preview
```

**Why:**
- No local setup needed
- Works on any OS
- Easy to share via download link
- Can be installed on any Android device

### iOS: Development Build via TestFlight
```bash
eas build --platform ios --profile preview
```

Then upload to TestFlight for easy distribution.

## Build Configuration

After running `eas build:configure`, you can customize `eas.json`:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "simulator": false
      }
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  }
}
```

## Distribution

### Android APK Distribution

1. **Download APK** from EAS build link
2. **Share APK file** via:
   - Email
   - Google Drive / Dropbox
   - Internal file sharing
3. **Team members enable** "Install from Unknown Sources" on Android devices
4. **Install APK** directly on device

### iOS Distribution

1. **TestFlight** (Recommended):
   - Upload build to App Store Connect
   - Add team members as testers
   - They receive email invitation

2. **Ad Hoc Distribution**:
   - Register device UDIDs
   - Build with ad hoc profile
   - Share IPA file
   - Install via iTunes/Finder

## Troubleshooting

### Build Fails

1. **Clear cache:**
```bash
npm start -- --clear
```

2. **Check dependencies:**
```bash
rm -rf node_modules
npm install
```

3. **Check Expo SDK version:**
```bash
npx expo install --fix
```

### Android Build Issues

- Ensure Android SDK is properly installed
- Check `ANDROID_HOME` environment variable
- Verify Java JDK is installed

### iOS Build Issues

- Ensure Xcode is up to date
- Run `pod install` in `ios/` directory
- Check Apple Developer account is active

## Quick Start Commands

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Configure builds
eas build:configure

# Build Android APK for testing
eas build --platform android --profile preview

# Build iOS for testing
eas build --platform ios --profile preview
```

## Next Steps

1. Run `eas build:configure` to set up build configuration
2. Choose your build method (EAS recommended)
3. Build APK/IPA
4. Share with team for review

For questions or issues, refer to:
- Expo Documentation: https://docs.expo.dev
- EAS Build Docs: https://docs.expo.dev/build/introduction/

