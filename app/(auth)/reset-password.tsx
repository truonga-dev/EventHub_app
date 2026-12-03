/**
 * Reset Password Screen — Real 2-Step Email Check & Password Update
 * Figma: Auth / Reset Password (node 704:7218)
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import { useEventStore } from '../../constants/eventStore';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const checkEmailExists = useEventStore((state) => state.checkEmailExists);
  const resetPassword = useEventStore((state) => state.resetPassword);

  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'email' | 'password'>('email');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleVerifyEmail = () => {
    setErrorMsg('');
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (!checkEmailExists(email)) {
      setErrorMsg('Không tìm thấy tài khoản nào với email này.');
      return;
    }
    setStep('password');
  };

  const handleUpdatePassword = () => {
    setErrorMsg('');
    if (newPassword.length < 6) {
      setErrorMsg('Mật khẩu mới phải có ít nhất 6 ký tự.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Mật khẩu xác nhận không khớp.');
      return;
    }
    const res = resetPassword(email, newPassword);
    if (!res.ok) {
      setErrorMsg(res.error || 'Không thể đặt lại mật khẩu.');
      return;
    }
    Alert.alert(
      'Đặt lại mật khẩu thành công',
      'Bạn có thể đăng nhập ngay bằng mật khẩu mới.',
      [{ text: 'Đăng nhập', onPress: () => router.replace('/(auth)/sign-in') }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
      </TouchableOpacity>

      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.subtitle}>
        {step === 'email'
          ? 'Please enter your email address to request a password reset'
          : `Enter a new password for ${email.trim()}`}
      </Text>

      {errorMsg ? (
        <View style={styles.errorBox}>
          <Ionicons name="alert-circle" size={18} color={Colors.coral} />
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      ) : null}

      {step === 'email' ? (
        <>
          <View style={styles.inputWrapper}>
            <Ionicons name="mail-outline" size={20} color={Colors.textHint} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="abc@email.com"
              placeholderTextColor={Colors.textHint}
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                if (errorMsg) setErrorMsg('');
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <TouchableOpacity style={styles.sendBtn} onPress={handleVerifyEmail} activeOpacity={0.85}>
            <Text style={styles.sendBtnText}>SEND</Text>
            <Ionicons name="arrow-forward" size={18} color={Colors.white} />
          </TouchableOpacity>
        </>
      ) : (
        <>
          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color={Colors.textHint} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="New password (min 6 chars)"
              placeholderTextColor={Colors.textHint}
              value={newPassword}
              onChangeText={(t) => {
                setNewPassword(t);
                if (errorMsg) setErrorMsg('');
              }}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color={Colors.textHint} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Confirm new password"
              placeholderTextColor={Colors.textHint}
              value={confirmPassword}
              onChangeText={(t) => {
                setConfirmPassword(t);
                if (errorMsg) setErrorMsg('');
              }}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity style={styles.sendBtn} onPress={handleUpdatePassword} activeOpacity={0.85}>
            <Text style={styles.sendBtnText}>UPDATE PASSWORD</Text>
            <Ionicons name="checkmark" size={18} color={Colors.white} />
          </TouchableOpacity>
        </>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: Layout.screenPaddingH,
    paddingTop: 60,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['2xl'],
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(240, 99, 90, 0.1)',
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: Spacing.md,
  },
  errorText: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    color: Colors.coral,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.base,
    height: Layout.inputHeight,
    marginBottom: Spacing.md,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
  },
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    height: Layout.buttonHeight,
    gap: Spacing.sm,
    marginTop: Spacing.sm,
    ...Shadow.lg,
  },
  sendBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.base,
    color: Colors.white,
    letterSpacing: 1,
  },
});
