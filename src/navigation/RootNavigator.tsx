import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/onboarding/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import OTPScreen from '../screens/auth/OTPScreen';
import ED1Screen from '../screens/onboarding/ED1Screen';
import ED2Screen from '../screens/onboarding/ED2Screen';
import ShopDetailsScreen from '../screens/onboarding/ShopDetailsScreen';
import AvailabilityScreen from '../screens/onboarding/AvailabilityScreen';
import ShopImagesScreen from '../screens/onboarding/ShopImagesScreen';
import AddEditProductScreen from '../screens/home/AddEditProductScreen';
import EditAvailabilityScreen from '../screens/home/EditAvailabilityScreen';
import EditStoreDetailsScreen from '../screens/home/EditStoreDetailsScreen';
import ProductDetailsScreen from '../screens/home/ProductDetailsScreen';
import OrderStatusScreen from '../screens/home/OrderStatusScreen';
import ScheduleDeliveryScreen from '../screens/home/ScheduleDeliveryScreen';
import PersonalInformationScreen from '../screens/home/PersonalInformationScreen';
import WithdrawScreen from '../screens/home/WithdrawScreen';
import SendMoneyScreen from '../screens/home/SendMoneyScreen';
import OrderDeclineScreen from '../screens/home/OrderDeclineScreen';
import TrackingScreen from '../screens/home/TrackingScreen';
import LanguageScreen from '../screens/home/LanguageScreen';
import AddDeliveryBoyScreen from '../screens/home/AddDeliveryBoyScreen';
import VendorTabs from './VendorTabs';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  OTP: undefined;
  ED1: undefined;
  ED2: undefined;
  ShopDetails: undefined;
  Availability: undefined;
  ShopImages: undefined;
  VendorHome: undefined;
  AddEditProduct: { productId?: string } | undefined;
  EditAvailability: undefined;
  EditStoreDetails: undefined;
  ProductDetails: undefined;
  OrderStatus: undefined;
  ScheduleDelivery: { orderId: string } | undefined;
  PersonalInformation: undefined;
  Withdraw: undefined;
  SendMoney: undefined;
  OrderDecline: undefined;
  Tracking: { orderId?: string } | undefined;
  Language: undefined;
  AddDeliveryBoy: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ headerShown: false }}
        initialRouteName="Splash"
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="OTP" component={OTPScreen} />
        <Stack.Screen name="ED1" component={ED1Screen} />
        <Stack.Screen name="ED2" component={ED2Screen} />
        <Stack.Screen name="ShopDetails" component={ShopDetailsScreen} />
        <Stack.Screen name="Availability" component={AvailabilityScreen} />
        <Stack.Screen name="ShopImages" component={ShopImagesScreen} />
        <Stack.Screen name="VendorHome" component={VendorTabs} />
        <Stack.Screen name="AddEditProduct" component={AddEditProductScreen} />
        <Stack.Screen name="EditAvailability" component={EditAvailabilityScreen} />
        <Stack.Screen name="EditStoreDetails" component={EditStoreDetailsScreen} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="OrderStatus" component={OrderStatusScreen} />
        <Stack.Screen name="ScheduleDelivery" component={ScheduleDeliveryScreen} />
        <Stack.Screen name="PersonalInformation" component={PersonalInformationScreen} />
        <Stack.Screen name="Withdraw" component={WithdrawScreen} />
        <Stack.Screen name="SendMoney" component={SendMoneyScreen} />
        <Stack.Screen name="OrderDecline" component={OrderDeclineScreen} />
        <Stack.Screen name="Tracking" component={TrackingScreen} />
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="AddDeliveryBoy" component={AddDeliveryBoyScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
