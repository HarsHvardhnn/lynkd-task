# Near Basket App - Complete User Journey

## Visual Flow Map

### Authentication Flow
1. **Splash Screen** → Continue button → Login
2. **Login Screen** → Enter mobile → Login button → OTP
3. **OTP Screen** → Enter OTP → Verify → ED1 (if new user) or Dashboard (if existing)

### Onboarding Flow (New Users)
4. **ED1 Screen** (Enter Your Details-1) → Continue → ED2
5. **ED2 Screen** (Enter Your Details) → Continue → ShopDetails
6. **ShopDetails Screen** (Shop Name) → Continue → Availability
7. **Availability Screen** (Service Availability) → Continue → ShopImages
8. **ShopImages Screen** (Upload Shop Images) → Continue → Dashboard

### Main App Flow (Tab Navigation)
- **Dashboard** (Home.png) - Main home screen with orders, earnings chart
- **Store** (Store.png) - Product management, shop details
- **Wallet** (Wallet.png) - Earnings, transactions, withdraw/send money
- **Profile** (Profile.png) - User settings and information

### Order Management Flow
9. **Orders Screen** (Pending Orders.png / Orders.png)
   - View all orders with search and filters
   - Accept Order button → OrderStatus
   - Decline Order button → OrderDecline
   - Schedule Shipment button → ScheduleDelivery
   - View order details → Tracking

10. **OrderDecline Screen** (Order Decline.png)
    - Select reason from dropdown
    - Submit → Back to Orders

11. **OrderStatus Screen** (Order Status.png)
    - View order details and status

12. **ScheduleDelivery Screen** (Schedule Delivery.png)
    - Select delivery type (dropdown)
    - Search delivery boys
    - Assign delivery boy → Back to Orders
    - Add Delivery Boy button → AddDeliveryBoy

13. **Tracking Screen** (Tracking.png)
    - View order tracking timeline
    - Order status stages with dates

14. **AddDeliveryBoy Screen** (Add Delivery Boy.png)
    - Enter Full Name, Mobile Number, Email
    - Add Delivery Boy button → Back to ScheduleDelivery

### Product Management Flow
15. **Products Screen** - List all products
16. **ProductDetails Screen** (Product Details.png) - View product details
17. **AddEditProduct Screen** (Edit Product.png) - Add or edit product

### Settings & Profile Flow
18. **PersonalInformation Screen** (Personal Information.png)
19. **Language Screen** (Language.png)
    - Select language dropdown
    - Cancel or Save Changes → Back to Profile

20. **EditStoreDetails Screen** - Edit shop information
21. **EditAvailability Screen** - Edit availability settings

### Wallet Flow
22. **Withdraw Screen** (Withdraw-1.png)
    - Select transfer method (Bank/UPI)
    - Select payment cards
    - Enter amount
    - Withdraw button → Back to Wallet

23. **SendMoney Screen** (Send Money.png)
    - Enter Receipt ID and Amount
    - Recent contacts list
    - Back to Wallet

## Navigation Connections

### From Orders Screen:
- Accept Order → OrderStatus
- Decline Order → OrderDecline
- Schedule Shipment → ScheduleDelivery
- View Details → Tracking

### From Profile Screen:
- Language → LanguageScreen
- Personal Information → PersonalInformationScreen
- Shop Details → EditStoreDetails

### From Wallet Screen:
- Withdraw → WithdrawScreen
- Smartpay → SendMoneyScreen

### From ScheduleDelivery Screen:
- Add Delivery Boy → AddDeliveryBoyScreen

## Figma File to Screen Mapping

| Figma File | Screen Component | Status |
|------------|-----------------|--------|
| Splash.png | SplashScreen | ✅ Created |
| Login.png | LoginScreen | ✅ Created |
| OTP.png | OTPScreen | ✅ Created |
| Enter Your Details-1.png | ED1Screen | ✅ Exists - Need Verify |
| Enter Your Details.png | ED2Screen | ✅ Exists - Need Verify |
| Shop Name.png | ShopDetailsScreen | ✅ Exists - Need Verify |
| Service Availability.png | AvailabilityScreen | ✅ Exists - Need Verify |
| Upload Shop Images.png | ShopImagesScreen | ✅ Exists - Need Verify |
| Home.png | DashboardScreen | ✅ Created |
| Store.png | StoreScreen | ✅ Exists - Need Verify |
| Wallet.png | WalletScreen | ✅ Created |
| Profile.png | ProfileScreen | ✅ Created |
| Pending Orders.png | OrdersScreen | ✅ Exists - Need Update |
| Order Decline.png | OrderDeclineScreen | ✅ Created |
| Decline Reason.png | (Same as OrderDecline) | ✅ Created |
| Order Status.png | OrderStatusScreen | ✅ Exists - Need Verify |
| Schedule Delivery.png | ScheduleDeliveryScreen | ✅ Exists - Need Update |
| Tracking.png | TrackingScreen | ✅ Created |
| Add Delivery Boy.png | AddDeliveryBoyScreen | ✅ Created |
| Product Details.png | ProductDetailsScreen | ✅ Exists - Need Verify |
| Edit Product.png | AddEditProductScreen | ✅ Exists - Need Verify |
| Personal Information.png | PersonalInformationScreen | ✅ Exists - Need Verify |
| Language.png | LanguageScreen | ✅ Created |
| Withdraw-1.png | WithdrawScreen | ✅ Created |
| Send Money.png | SendMoneyScreen | ✅ Created |

## Next Steps

1. Update ScheduleDeliveryScreen to match Figma (delivery type dropdown, assign buttons, search)
2. Update OrdersScreen to match Figma (search, filters, proper card layout)
3. Add navigation connections (Orders → OrderDecline, Orders → Tracking, Profile → Language)
4. Verify all existing screens match their Figma designs
5. Test complete user journey

