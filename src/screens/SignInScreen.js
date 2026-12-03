import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import EventHubLogo from '../components/EventHubLogo';
import CustomInput from '../components/CustomInput';
import PrimaryButton from '../components/PrimaryButton';
import SocialButton from '../components/SocialButton';

export default function SignInScreen({
  onNavigateToSignUp,
  onSignInSuccess,
  onSignInAttempt,
  onSocialSignIn,
  onNavigateToForgotPassword,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSignIn = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage('Vui lòng nhập email.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setErrorMessage('Email không đúng định dạng.');
      return;
    }
    if (!password) {
      setErrorMessage('Vui lòng nhập mật khẩu.');
      return;
    }

    setErrorMessage('');
    if (onSignInAttempt) {
      const result = onSignInAttempt({ email: trimmedEmail, password, rememberMe });
      if (result && !result.ok) {
        setErrorMessage(result.error || 'Email hoặc mật khẩu không đúng.');
      }
      return;
    }
    if (onSignInSuccess) {
      onSignInSuccess();
    }
  };

  const handleSocial = (provider) => {
    setErrorMessage('');
    if (onSocialSignIn) {
      onSocialSignIn(provider);
    } else if (onSignInSuccess) {
      onSignInSuccess();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo Header */}
          <View style={styles.logoContainer}>
            <EventHubLogo size="medium" layout="row" />
          </View>

          {/* Title */}
          <Text style={styles.title}>Sign in</Text>

          {/* Input Fields */}
          <CustomInput
            icon="mail"
            placeholder="abc@email.com"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errorMessage) setErrorMessage('');
            }}
            keyboardType="email-address"
          />

          <CustomInput
            icon="lock"
            placeholder="Your password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errorMessage) setErrorMessage('');
            }}
            secureTextEntry
          />

          {errorMessage ? (
            <Text style={styles.errorText}>{errorMessage}</Text>
          ) : (
            <Text style={styles.hintText}>Tài khoản mẫu: abc@email.com / 123456</Text>
          )}

          {/* Remember Me & Forgot Password */}
          <View style={styles.optionsRow}>
            <View style={styles.rememberContainer}>
              <Switch
                value={rememberMe}
                onValueChange={setRememberMe}
                trackColor={{ false: '#E0E0E0', true: '#5669FF' }}
                thumbColor="#FFFFFF"
                style={styles.switch}
              />
              <Text style={styles.rememberText}>Remember Me</Text>
            </View>

            <TouchableOpacity
              onPress={onNavigateToForgotPassword}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button */}
          <PrimaryButton
            title="SIGN IN"
            onPress={handleSignIn}
            style={styles.signInButton}
          />

          {/* OR Divider */}
          <View style={styles.orDivider}>
            <View style={styles.dividerLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Logins */}
          <SocialButton
            type="google"
            onPress={() => handleSocial('Google')}
            style={styles.socialBtn}
          />
          <SocialButton
            type="facebook"
            onPress={() => handleSocial('Facebook')}
            style={styles.socialBtn}
          />

          {/* Footer */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don’t have an account? </Text>
            <TouchableOpacity onPress={onNavigateToSignUp} activeOpacity={0.7}>
              <Text style={styles.footerLink}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 56,
    paddingBottom: 36,
  },
  errorText: {
    color: '#EB5757',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 4,
  },
  hintText: {
    color: '#747688',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 4,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 16,
    textAlign: 'left',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switch: {
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
    marginRight: 6,
  },
  rememberText: {
    fontSize: 14,
    color: '#120D26',
    fontWeight: '400',
  },
  forgotText: {
    fontSize: 14,
    color: '#120D26',
    fontWeight: '400',
  },
  signInButton: {
    marginTop: 18,
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EDEDED',
  },
  orText: {
    marginHorizontal: 14,
    color: '#9D9898',
    fontSize: 14,
    fontWeight: '500',
  },
  socialBtn: {
    marginVertical: 6,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  footerText: {
    fontSize: 15,
    color: '#120D26',
  },
  footerLink: {
    fontSize: 15,
    color: '#5669FF',
    fontWeight: '600',
  },
});
