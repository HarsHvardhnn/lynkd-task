# Near Basket - Vendor Management App

A comprehensive React Native mobile application for vendors to manage their store, products, orders, and financial transactions. Built with Expo, TypeScript, and Redux Toolkit, this app provides a complete solution for vendor operations including order management, product catalog, wallet functionality, and delivery scheduling.

## 📱 Project Overview

Near Basket is a vendor-facing mobile application that enables store owners to:
- Manage their product inventory and store details
- Process and track customer orders
- Handle financial transactions and withdrawals
- Schedule deliveries and manage delivery personnel
- Monitor earnings and analytics through interactive dashboards

The application follows a feature-based architecture with clean separation of concerns, making it maintainable and scalable for future enhancements.

## ✨ Key Features Implemented

### Authentication & Onboarding
- **Splash Screen**: Branded welcome screen with app logo
- **Login**: Phone number-based authentication with country code support
- **OTP Verification**: Secure one-time password verification
- **Onboarding Flow**: Multi-step setup for new vendors including:
  - Personal details entry
  - Shop details configuration
  - Service availability setup
  - Shop image uploads

### Dashboard & Analytics
- **Home Dashboard**: 
  - Real-time earnings overview
  - Interactive weekly earnings chart with area visualization
  - Recent orders summary
  - Today's order statistics
  - Period-based filtering (Day/Week/Month/Year)

### Order Management
- **Orders Screen**: Comprehensive order listing with:
  - Search functionality
  - Category filters (Groceries, Orders, Cancelled, etc.)
  - Order status badges
  - Accept/Decline actions
  - Schedule shipment functionality
- **Order Status**: Detailed order information and status tracking
- **Order Decline**: Reason-based order rejection with dropdown selection
- **Order Tracking**: Timeline visualization of order progress from confirmation to delivery
- **Schedule Delivery**: 
  - Delivery type selection (Self/Delivery Boy/Third Party)
  - Delivery boy search and assignment
  - Add new delivery personnel

### Product Management
- **Products Screen**: Product catalog with grid/list views
- **Product Details**: Comprehensive product information display
- **Add/Edit Product**: Full CRUD operations for product management
- **Store Screen**: Store overview with product inventory management

### Wallet & Financial
- **Wallet Screen**: 
  - Total earnings display
  - Transaction history with pull-up drawer
  - Payment card management (Co.payment Cards, Smartpay)
  - Interactive earnings chart
- **Withdraw Screen**: 
  - Bank transfer and UPI withdrawal options
  - Payment card selection
  - Withdrawal history
- **Send Money Screen**: 
  - Receipt ID and amount input
  - Recent contacts for quick transfers

### Profile & Settings
- **Profile Screen**: User profile management
- **Personal Information**: Edit personal details
- **Language Selection**: Multi-language support with dropdown
- **Shop Details**: Store information management
- **Availability Settings**: Service availability configuration

## 🏗️ Project Structure

```
vendor-app-exam/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx       # Custom button with variants
│   │   ├── Card.tsx         # Card container component
│   │   ├── Input.tsx        # Text input component
│   │   ├── LoadingSpinner.tsx
│   │   ├── StatusBadge.tsx  # Order status badges
│   │   ├── StripeOverlay.tsx # Glass-morphic stripe effect
│   │   └── index.ts         # Barrel export
│   │
│   ├── constants/           # App-wide constants
│   │   ├── colors.ts        # Color palette
│   │   ├── sizes.ts         # Font sizes, spacing, border radius
│   │   └── index.ts
│   │
│   ├── navigation/          # Navigation configuration
│   │   ├── RootNavigator.tsx # Main stack navigator
│   │   └── VendorTabs.tsx   # Bottom tab navigator
│   │
│   ├── screens/             # Screen components
│   │   ├── auth/            # Authentication screens
│   │   ├── onboarding/      # Onboarding flow screens
│   │   └── home/            # Main app screens
│   │
│   ├── store/               # Redux state management
│   │   ├── slices/          # Redux slices (auth, orders, products, etc.)
│   │   ├── hooks.ts         # Typed Redux hooks
│   │   └── index.ts         # Store configuration
│   │
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   │
│   └── utils/               # Utility functions
│       ├── validation.ts    # Input validation helpers
│       ├── format.ts        # Data formatting utilities
│       └── index.ts
│
├── assets/                  # Images and static assets
├── App.tsx                  # Root component
├── app.json                 # Expo configuration
└── package.json             # Dependencies and scripts
```

### Architecture Rationale

**Feature-Based Organization**: Screens are organized by feature domain (auth, onboarding, home) rather than by component type. This makes it easier to locate related functionality and maintain feature boundaries.

**Barrel Exports**: Using `index.ts` files for clean imports reduces import path complexity and provides a single entry point for modules.

**Component Reusability**: Common UI patterns are extracted into reusable components (Button, Card, Input) to ensure consistency and reduce code duplication.

**Centralized Constants**: Colors, sizes, and spacing values are centralized to maintain design consistency and enable easy theming.

**Type Safety**: Full TypeScript implementation ensures type safety across the application, reducing runtime errors and improving developer experience.

## 🎯 Major Architectural Decisions & Trade-offs

### 1. **Expo vs React Native CLI**
**Decision**: Used Expo for faster development and easier deployment
**Trade-off**: 
- ✅ Faster setup, no native code compilation needed
- ✅ Built-in features (icons, linear gradient, image picker)
- ✅ Easier OTA updates
- ❌ Limited access to some native modules (though most are available via Expo modules)

### 2. **Redux Toolkit vs Context API**
**Decision**: Redux Toolkit for state management
**Trade-off**:
- ✅ Better performance for complex state
- ✅ DevTools support for debugging
- ✅ Predictable state updates
- ✅ Better suited for future scaling
- ❌ More boilerplate than Context API
- ❌ Steeper learning curve

### 3. **TypeScript vs JavaScript**
**Decision**: Full TypeScript implementation
**Trade-off**:
- ✅ Type safety catches errors at compile time
- ✅ Better IDE support and autocomplete
- ✅ Self-documenting code
- ❌ Slightly more verbose
- ❌ Initial setup overhead

### 4. **Stack Navigator + Tab Navigator**
**Decision**: Hybrid navigation (Stack for auth/onboarding, Tabs for main app)
**Trade-off**:
- ✅ Clear separation between authenticated and unauthenticated flows
- ✅ Better UX with bottom tabs for main features
- ✅ Easy navigation between screens
- ❌ More complex navigation structure

### 5. **Custom SVG Charts vs Chart Library**
**Decision**: Custom SVG implementation for earnings chart
**Trade-off**:
- ✅ Full control over design and animations
- ✅ Matches Figma design exactly
- ✅ No additional dependencies
- ❌ More code to maintain
- ❌ Less feature-rich than dedicated chart libraries

### 6. **Animated API for Drawer**
**Decision**: Native Animated API with PanResponder for wallet drawer
**Trade-off**:
- ✅ Smooth 60fps animations
- ✅ Native performance
- ✅ No additional dependencies
- ❌ More complex implementation than third-party libraries

## 📦 Third-Party Dependencies

### Core Framework
- **expo (~54.0.30)**: React Native framework with built-in features
  - *Justification*: Provides development tools, asset management, and native module access without native code compilation

- **react (19.1.0)**: UI library
  - *Justification*: Core React library for building UI components

- **react-native (0.81.5)**: Mobile framework
  - *Justification*: Enables cross-platform mobile development

### Navigation
- **@react-navigation/native (^7.1.26)**: Navigation library
- **@react-navigation/native-stack (^7.9.0)**: Stack navigator
- **@react-navigation/bottom-tabs (^7.9.0)**: Tab navigator
  - *Justification*: Industry-standard navigation solution with excellent TypeScript support, deep linking, and performance optimizations

### State Management
- **@reduxjs/toolkit (^2.11.2)**: Redux state management
- **react-redux (^9.2.0)**: React bindings for Redux
  - *Justification*: Provides predictable state management, time-travel debugging, and excellent middleware support for complex app state

### UI & Styling
- **expo-linear-gradient (^15.0.8)**: Gradient backgrounds
  - *Justification*: Used for wallet screen gradient background (Expo-compatible alternative to react-native-linear-gradient)

- **react-native-svg (^15.15.1)**: SVG rendering
  - *Justification*: Enables custom chart visualizations and scalable graphics matching Figma designs exactly

- **react-native-safe-area-context (~5.6.0)**: Safe area handling
  - *Justification*: Ensures UI elements don't overlap with device notches and system UI

### Icons
- **@expo/vector-icons (^15.0.3)**: Icon library
  - *Justification*: Comprehensive icon set (Ionicons, MaterialIcons, etc.) with Expo integration

### Utilities
- **@react-native-async-storage/async-storage (^2.2.0)**: Local storage
  - *Justification*: Persistent storage for user preferences and cached data

- **@react-native-community/datetimepicker (8.4.4)**: Date/time picker
  - *Justification*: Native date and time selection for delivery scheduling

- **@react-native-picker/picker (^2.11.4)**: Dropdown picker
  - *Justification*: Native dropdown components for language selection and other picker needs

### Image Handling
- **expo-image-picker (~17.0.10)**: Image selection
  - *Justification*: Camera and gallery access for shop image uploads

### Authentication
- **expo-apple-authentication (~8.0.8)**: Apple Sign In
- **expo-auth-session (~7.0.10)**: OAuth sessions
  - *Justification*: Social authentication options (prepared for future implementation)

### Development
- **typescript (^5.9.2)**: Type checking
  - *Justification*: Type safety and improved developer experience

## 📦 Building the App

For detailed build instructions, see [BUILD_INSTRUCTIONS.md](./BUILD_INSTRUCTIONS.md)

### Quick Build Commands

**For Android APK (Recommended for team review):**
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build Android APK
eas build --platform android --profile preview
```

**For iOS:**
```bash
eas build --platform ios --profile preview
```

**Local Android Build:**
```bash
npx expo run:android
```

**Local iOS Build (macOS only):**
```bash
npx expo run:ios
```

## 🚀 Setup and Running Instructions

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn package manager
- Expo CLI (installed globally or via npx)
- iOS Simulator (for iOS) or Android Emulator/device (for Android)
- Expo Go app on your mobile device (optional, for testing)

### Step-by-Step Setup

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd vendor-app-exam
```

#### 2. Install Dependencies
```bash
npm install
```

or

```bash
yarn install
```

#### 3. Start the Development Server
```bash
npm start
```

or

```bash
yarn start
```

This will start the Expo development server and display a QR code in the terminal.

#### 4. Run on iOS Simulator
```bash
npm run ios
```

or

```bash
yarn ios
```

**Note**: Requires Xcode and iOS Simulator to be installed (macOS only).

#### 5. Run on Android Emulator
```bash
npm run android
```

or

```bash
yarn android
```

**Note**: Requires Android Studio and Android SDK to be installed. Make sure an emulator is running or a device is connected.

#### 6. Run on Physical Device

**Option A: Using Expo Go**
1. Install Expo Go app from App Store (iOS) or Play Store (Android)
2. Scan the QR code displayed in the terminal
3. The app will load on your device

**Option B: Development Build**
1. Build a development client: `npx expo run:ios` or `npx expo run:android`
2. Install the generated app on your device

### Troubleshooting

**Metro bundler cache issues:**
```bash
npm start -- --clear
```

**Node modules issues:**
```bash
rm -rf node_modules
npm install
```

**iOS build issues:**
```bash
cd ios
pod install
cd ..
```

**Android build issues:**
- Ensure Android SDK is properly configured
- Check that `ANDROID_HOME` environment variable is set
- Verify Java JDK is installed

## 🎨 Design Decisions & Improvements

### Assumptions Made

1. **Mock Data**: The app uses mock data for orders, products, and transactions since no backend API was provided. All data is stored in Redux state and resets on app restart.

2. **Authentication Flow**: Phone number authentication is implemented with OTP verification. The actual OTP sending/receiving would be handled by a backend service in production.

3. **Image Uploads**: Image picker functionality is implemented, but actual upload to a server would require backend integration.

4. **Payment Integration**: Wallet and payment screens are UI-only. Actual payment processing would require integration with payment gateways.

5. **Navigation Flow**: The app assumes users complete onboarding before accessing main features. In production, this would be based on user profile completion status.

### Design Deviations from Figma

1. **Color Adjustments**: 
   - Used slightly lighter green (`#4CAF50`) for better accessibility and modern look
   - Maintained brand consistency while ensuring text readability

2. **Spacing Optimizations**:
   - Adjusted some spacing values to accommodate different screen sizes
   - Ensured content fits properly on smaller devices

3. **Interactive Elements**:
   - Added ripple effects and shadows to buttons for better user feedback
   - Enhanced drawer animations for smoother user experience

### Proactive Improvements

1. **Error Handling**: 
   - Input validation on all forms
   - Error messages for invalid inputs
   - Loading states for async operations

2. **Accessibility**:
   - Proper touch target sizes (minimum 44x44 points)
   - Semantic component structure
   - Color contrast compliance

3. **Performance Optimizations**:
   - Memoized expensive calculations
   - Optimized FlatList rendering
   - Lazy loading for images

4. **Code Quality**:
   - TypeScript for type safety
   - Reusable components to reduce duplication
   - Consistent code formatting
   - Barrel exports for clean imports

5. **User Experience**:
   - Pull-to-refresh on list screens
   - Smooth animations and transitions
   - Clear visual feedback for user actions
   - Intuitive navigation patterns

6. **State Management**:
   - Centralized state with Redux Toolkit
   - Normalized data structures
   - Optimistic updates for better perceived performance

## 📱 Screen Flow

The app follows this user journey:

1. **Splash** → **Login** → **OTP** → **Onboarding** (ED1 → ED2 → Shop Details → Availability → Shop Images) → **Dashboard**

2. **Main App** (Tab Navigation):
   - **Dashboard**: Home screen with earnings and orders
   - **Store**: Product management
   - **Wallet**: Financial transactions
   - **Profile**: Settings and account management

3. **Order Management Flow**:
   - Orders → Accept/Decline → Order Status/Tracking
   - Orders → Schedule Delivery → Assign Delivery Boy

4. **Wallet Flow**:
   - Wallet → Withdraw → Bank/UPI Transfer
   - Wallet → Send Money → Receipt ID Entry

See `APP_FLOW.md` for detailed navigation mapping.

## 🔧 Development Notes

### TypeScript Configuration
The project uses strict TypeScript settings for maximum type safety. All components, functions, and state are fully typed.

### State Management Pattern
Redux slices are organized by domain (auth, orders, products, etc.). Each slice contains:
- Initial state
- Reducers for state updates
- Action creators (automatically generated by Redux Toolkit)

### Component Patterns
- Functional components with hooks
- Custom hooks for reusable logic
- Presentational components separated from container components where appropriate

### Styling Approach
- StyleSheet API for performance
- Centralized constants for consistency
- Responsive design considerations
- Platform-specific adjustments where needed

## 📄 License

This project is private and proprietary.

## 👥 Team

Built for vendor management and order processing system.

---

**Note**: This is a development build. For production deployment, additional considerations include:
- Backend API integration
- Environment variable configuration
- Error tracking and analytics
- Performance monitoring
- Security hardening
- App store optimization

