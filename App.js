import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import SignInScreen from './src/screens/SignInScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import VerificationScreen from './src/screens/VerificationScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
import HomeScreen from './src/screens/HomeScreen';
import EventDetailsScreen from './src/screens/EventDetailsScreen';
import SearchScreen from './src/screens/SearchScreen';
import MapViewScreen from './src/screens/MapViewScreen';
import EventsScreen from './src/screens/EventsScreen';
import FilterScreen from './src/screens/FilterScreen';
import MyProfileScreen from './src/screens/MyProfileScreen';
import OrganizerProfileScreen from './src/screens/OrganizerProfileScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import InviteFriendScreen from './src/screens/InviteFriendScreen';
import ShareScreen from './src/screens/ShareScreen';
import DemoSwitcher from './src/components/DemoSwitcher';

const INITIAL_ACCOUNTS = [
  {
    fullName: 'Ashfak Sayem',
    email: 'abc@email.com',
    password: '123456',
  },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('signin');
  const [eventOrigin, setEventOrigin] = useState('home');
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);

  const openEventDetails = (origin) => {
    setEventOrigin(origin);
    setCurrentScreen('eventdetails');
  };
  const [currentUser, setCurrentUser] = useState(null);
  const [pendingAuth, setPendingAuth] = useState(null);

  const handleSignInAttempt = ({ email, password }) => {
    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
    );
    if (!matched) {
      return {
        ok: false,
        error: 'Email hoặc mật khẩu chưa đúng (hoặc tài khoản chưa đăng ký).',
      };
    }
    setCurrentUser(matched);
    setCurrentScreen('home');
    return { ok: true };
  };

  const handleSocialSignIn = (provider) => {
    const socialUser = {
      fullName: `${provider} User`,
      email: `${provider.toLowerCase()}@eventhub.demo`,
    };
    setCurrentUser(socialUser);
    Alert.alert('Đăng nhập thành công', `Đã đăng nhập bằng ${provider}.`);
    setCurrentScreen('home');
  };

  const handleSignUpSubmit = ({ fullName, email, password }) => {
    const exists = accounts.some(
      (acc) => acc.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      return {
        ok: false,
        error: 'Email này đã được đăng ký. Vui lòng đăng nhập.',
      };
    }
    const newUser = { fullName, email, password };
    setPendingAuth({ flow: 'signup', email, pendingUser: newUser });
    Alert.alert('Đã gửi mã xác minh', `Nhập 4 số bất kỳ (VD: 1234) để hoàn tất đăng ký cho ${email}.`);
    setCurrentScreen('verification');
    return { ok: true };
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onStart={() => setCurrentScreen('onboard1')} />;
      case 'onboard1':
        return (
          <OnboardingScreen
            initialIndex={0}
            onComplete={() => setCurrentScreen('signin')}
          />
        );
      case 'onboard2':
        return (
          <OnboardingScreen
            initialIndex={1}
            onComplete={() => setCurrentScreen('signin')}
          />
        );
      case 'onboard3':
        return (
          <OnboardingScreen
            initialIndex={2}
            onComplete={() => setCurrentScreen('signin')}
          />
        );
      case 'signin':
        return (
          <SignInScreen
            onNavigateToSignUp={() => setCurrentScreen('signup')}
            onNavigateToForgotPassword={() => setCurrentScreen('resetpassword')}
            onSignInAttempt={handleSignInAttempt}
            onSocialSignIn={handleSocialSignIn}
            onSignInSuccess={() => setCurrentScreen('home')}
          />
        );
      case 'signup':
        return (
          <SignUpScreen
            onNavigateToSignIn={() => setCurrentScreen('signin')}
            onSignUpSubmit={handleSignUpSubmit}
            onSocialSignIn={handleSocialSignIn}
            onSignUpSuccess={() => {
              Alert.alert('Đăng ký thành công!');
              setCurrentScreen('verification');
            }}
          />
        );
      case 'resetpassword':
        return (
          <ResetPasswordScreen
            onBack={() => setCurrentScreen('signin')}
            onSendSuccess={(email) => {
              setPendingAuth({ flow: 'resetpassword', email });
              Alert.alert('Đã gửi mã xác minh', `Mã xác minh đã được gửi tới ${email}.`);
              setCurrentScreen('verification');
            }}
          />
        );
      case 'verification':
        return (
          <VerificationScreen
            targetLabel={pendingAuth?.email}
            onBack={() => setCurrentScreen(pendingAuth?.flow === 'signup' ? 'signup' : 'resetpassword')}
            onVerifySuccess={() => {
              if (pendingAuth?.flow === 'signup' && pendingAuth.pendingUser) {
                setAccounts((prev) => [...prev, pendingAuth.pendingUser]);
                setCurrentUser(pendingAuth.pendingUser);
                setPendingAuth(null);
                Alert.alert('Đăng ký thành công!', `Chào mừng ${pendingAuth.pendingUser.fullName}!`);
              } else {
                setPendingAuth(null);
                Alert.alert('Xác minh thành công!');
              }
              setCurrentScreen('home');
            }}
          />
        );
      case 'home':
        return (
          <HomeScreen
            key="home"
            userName={currentUser?.fullName || 'Ashfak Sayem'}
            onSelectEvent={() => openEventDetails('home')}
            onSignOut={() => {
              setCurrentUser(null);
              setCurrentScreen('signin');
            }}
            onNavigateToSearch={() => setCurrentScreen('search')}
            onNavigateToMap={() => setCurrentScreen('map')}
            onNavigateToEvents={() => setCurrentScreen('events')}
            onNavigateToProfile={() => setCurrentScreen('myprofile')}
            onNavigateToNotifications={() => setCurrentScreen('notifications')}
            onNavigateToInvite={() => setCurrentScreen('invitefriend')}
            initialDrawerOpen={false}
          />
        );
      case 'eventdetails':
        return (
          <EventDetailsScreen
            onBack={() => setCurrentScreen(eventOrigin)}
            onBuyTicket={() => Alert.alert('Thông báo', 'Đã mua vé thành công ($120)!')}
            onPressOrganizer={() => setCurrentScreen('organizerprofile')}
            onPressInvite={() => setCurrentScreen('invitefriend')}
            onPressShare={() => setCurrentScreen('share')}
          />
        );
      case 'search':
        return (
          <SearchScreen
            onBack={() => setCurrentScreen('home')}
            onSelectEvent={() => openEventDetails('search')}
          />
        );
      case 'map':
        return (
          <MapViewScreen
            onBack={() => setCurrentScreen('home')}
            onSelectEvent={() => openEventDetails('map')}
          />
        );
      case 'events':
        return (
          <EventsScreen
            onBack={() => setCurrentScreen('home')}
            onSelectEvent={() => openEventDetails('events')}
            onNavigateToSearch={() => setCurrentScreen('search')}
            initialTab="upcoming"
          />
        );
      case 'emptyevents':
        return (
          <EventsScreen
            onBack={() => setCurrentScreen('home')}
            onSelectEvent={() => openEventDetails('emptyevents')}
            onNavigateToSearch={() => setCurrentScreen('search')}
            forceEmptyState={true}
          />
        );
      case 'filter':
        return (
          <FilterScreen
            onBack={() => setCurrentScreen('events')}
            onApply={() => setCurrentScreen('events')}
          />
        );
      case 'myprofile':
        return (
          <MyProfileScreen
            userName={currentUser?.fullName || 'Ashfak Sayem'}
            onBack={() => setCurrentScreen('home')}
            onEditProfile={() => Alert.alert('Thông báo', 'Chỉnh sửa hồ sơ cá nhân')}
          />
        );
      case 'organizerprofile':
        return (
          <OrganizerProfileScreen
            key="organizerprofile"
            onBack={() => setCurrentScreen('eventdetails')}
            onSelectEvent={() => openEventDetails('organizerprofile')}
            initialTab="about"
          />
        );
      case 'organizer_event':
        return (
          <OrganizerProfileScreen
            key="organizer_event"
            onBack={() => setCurrentScreen('eventdetails')}
            onSelectEvent={() => openEventDetails('organizer_event')}
            initialTab="event"
          />
        );
      case 'organizer_review':
        return (
          <OrganizerProfileScreen
            key="organizer_review"
            onBack={() => setCurrentScreen('eventdetails')}
            onSelectEvent={() => openEventDetails('organizer_review')}
            initialTab="reviews"
          />
        );
      case 'notifications':
        return (
          <NotificationScreen
            onBack={() => setCurrentScreen('home')}
            forceEmptyState={false}
          />
        );
      case 'emptynotifications':
        return (
          <NotificationScreen
            onBack={() => setCurrentScreen('home')}
            forceEmptyState={true}
          />
        );
      case 'invitefriend':
        return (
          <InviteFriendScreen
            onBack={() => setCurrentScreen('home')}
            onInviteSuccess={() => setCurrentScreen('home')}
          />
        );
      case 'share':
        return (
          <ShareScreen
            onBack={() => setCurrentScreen('eventdetails')}
          />
        );
      case 'drawermenu':
        return (
          <HomeScreen
            key="drawermenu"
            userName={currentUser?.fullName || 'Ashfak Sayem'}
            onSelectEvent={() => openEventDetails('home')}
            onSignOut={() => {
              setCurrentUser(null);
              setCurrentScreen('signin');
            }}
            onNavigateToSearch={() => setCurrentScreen('search')}
            onNavigateToMap={() => setCurrentScreen('map')}
            onNavigateToEvents={() => setCurrentScreen('events')}
            onNavigateToProfile={() => setCurrentScreen('myprofile')}
            onNavigateToNotifications={() => setCurrentScreen('notifications')}
            onNavigateToInvite={() => setCurrentScreen('invitefriend')}
            initialDrawerOpen={true}
          />
        );
      default:
        return (
          <HomeScreen
            userName={currentUser?.fullName || 'Ashfak Sayem'}
            onSelectEvent={() => openEventDetails('home')}
            onSignOut={() => {
              setCurrentUser(null);
              setCurrentScreen('signin');
            }}
            onNavigateToSearch={() => setCurrentScreen('search')}
            onNavigateToMap={() => setCurrentScreen('map')}
            onNavigateToEvents={() => setCurrentScreen('events')}
            onNavigateToProfile={() => setCurrentScreen('myprofile')}
            onNavigateToNotifications={() => setCurrentScreen('notifications')}
            onNavigateToInvite={() => setCurrentScreen('invitefriend')}
          />
        );
    }
  };

  const isLightStatusBar =
    currentScreen === 'home' ||
    currentScreen === 'drawermenu' ||
    currentScreen === 'eventdetails' ||
    currentScreen.startsWith('onboard');

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style={isLightStatusBar ? 'light' : 'dark'} />
        {renderScreen()}
        <DemoSwitcher
          currentScreen={currentScreen}
          onSelectScreen={(screenId) => setCurrentScreen(screenId)}
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});