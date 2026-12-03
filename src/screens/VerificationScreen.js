import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';

export default function VerificationScreen({
  onBack,
  onVerifySuccess,
  phoneNumber = '+1 2620 0323 7631',
  targetLabel,
}) {
  const [code, setCode] = useState('');
  const [timer, setTimer] = useState(20);
  const [errorMessage, setErrorMessage] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    if (timer === 0) {
      setTimer(20);
    }
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleBoxPress = () => {
    inputRef.current?.focus();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.content}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.7}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>

          {/* Title & Subtitle */}
          <Text style={styles.title}>Verification</Text>
          <Text style={styles.subtitle}>
            We’ve send you the verification code on {targetLabel || phoneNumber}
          </Text>

          {/* 4 OTP Digit Boxes */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={handleBoxPress}
            style={styles.otpRow}
          >
            {[0, 1, 2, 3].map((index) => {
              const digit = code[index] || '';
              const isFocused = code.length === index;
              return (
                <View
                  key={index}
                  style={[
                    styles.otpBox,
                    isFocused && styles.otpBoxFocused,
                    digit !== '' && styles.otpBoxFilled,
                  ]}
                >
                  <Text style={styles.otpText}>{digit || (isFocused ? '—' : '')}</Text>
                </View>
              );
            })}
          </TouchableOpacity>

          {/* Hidden Input to capture native keyboard */}
          <TextInput
            ref={inputRef}
            value={code}
            onChangeText={(text) => {
              setCode(text.replace(/[^0-9]/g, '').slice(0, 4));
              if (errorMessage) setErrorMessage('');
            }}
            keyboardType="number-pad"
            maxLength={4}
            style={styles.hiddenInput}
            autoFocus
          />

          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

          {/* Continue Button */}
          <PrimaryButton
            title="CONTINUE"
            onPress={() => {
              if (code.length < 4) {
                setErrorMessage('Vui lòng nhập đủ 4 chữ số xác minh (VD: 1234).');
                return;
              }
              setErrorMessage('');
              if (onVerifySuccess) {
                onVerifySuccess(code);
              }
            }}
            style={styles.continueButton}
          />

          {/* Resend Timer */}
          <View style={styles.resendRow}>
            <Text style={styles.resendText}>Re-send code in </Text>
            <TouchableOpacity onPress={handleResend} disabled={timer > 0}>
              <Text style={[styles.timerText, timer === 0 && styles.resendActiveText]}>
                {timer > 0 ? formatTimer(timer) : 'Resend Now'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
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
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 52,
  },
  errorText: {
    color: '#EB5757',
    fontSize: 13,
    fontWeight: '500',
    marginTop: -20,
    marginBottom: 12,
    textAlign: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#747688',
    lineHeight: 22,
    marginBottom: 28,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  otpBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E4DFDF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxFocused: {
    borderColor: '#5669FF',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  otpBoxFilled: {
    borderColor: '#E4DFDF',
  },
  otpText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  continueButton: {
    marginTop: 8,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  resendText: {
    fontSize: 14,
    color: '#120D26',
  },
  timerText: {
    fontSize: 14,
    color: '#5669FF',
    fontWeight: '600',
  },
  resendActiveText: {
    textDecorationLine: 'underline',
  },
});
