# localServ Mobile

A React Native mobile application built with Expo for service providers (similar to UrbanCompany partners). This app allows service providers to manage jobs, track earnings, handle KYC verification, and manage their teams.

## Features

- 🔐 **Mobile Authentication**: Login with phone number and OTP verification
- 📱 **Dashboard**: Overview of jobs, earnings, and quick actions
- 🔧 **Job Management**: View, accept, and manage service requests
- 👤 **Profile Management**: Complete profile with KYC verification
- 👥 **Team Management**: Manage team members and assignments
- 💰 **Payouts**: Track earnings and payout history
- 📋 **Multi-step Onboarding**: Complete KYC process with document upload
- 🔔 **Notifications**: Stay updated with job requests and updates

## Getting Started

### Prerequisites

- Node.js (16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your mobile device (for testing)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
# or
npx expo start
```

3. Run on different platforms:
```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web browser
npm run web
```

### Testing on Device

1. Install the **Expo Go** app on your iOS or Android device
2. Scan the QR code from the terminal or Expo Dev Tools
3. The app will load on your device

## Project Structure

```
src/
├── screens/           # App screens
│   ├── DashboardScreen.tsx
│   ├── JobsScreen.tsx
│   ├── OnboardingScreen.tsx
│   ├── ProfileScreen.tsx
│   └── ...
├── navigation/        # Navigation configuration
│   └── MainNavigator.tsx
├── styles/           # Global styles and themes
│   └── globalStyles.ts
└── components/       # Reusable components
```

## Key Screens

- **Login**: Phone number input with OTP verification
- **OTP Verification**: 6-digit code input with auto-focus and resend functionality
- **Dashboard**: Main overview with stats, quick actions, and recent jobs
- **Jobs**: Job listing with filtering, details modal, and action buttons
- **Onboarding**: 4-step KYC process with form validation
- **Profile**: User profile with achievements and settings
- **Team**: Team member management (placeholder)
- **Payouts**: Earnings and payout management (placeholder)

## Authentication Flow (Demo)

1. **Phone Login**: Enter any valid phone number (formatted automatically)
2. **OTP Verification**: Enter any 6-digit code (accepts any combination)
   - For best demo experience, try: `123456`
   - Auto-focus between input fields
   - Resend OTP functionality with 24-second cooldown
3. **Main App**: Access to all features after successful verification

## Technologies Used

- **React Native** with **Expo** framework
- **React Navigation** for navigation
- **TypeScript** for type safety
- **Expo Vector Icons** for icons
- **React Native Safe Area Context** for device compatibility

## Development Notes

- The app uses a comprehensive styling system with consistent colors, typography, and spacing
- All screens are mobile-optimized with touch interactions
- Navigation includes both tab navigation and stack navigation
- Modals are implemented natively for better mobile experience
- Icons use Expo's vector icon library for consistency

## Future Enhancements

- [ ] Implement real API integration
- [ ] Add camera functionality for document upload
- [ ] Implement push notifications
- [ ] Add offline support
- [ ] Integrate maps for job locations
- [ ] Add real-time job tracking