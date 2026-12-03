/**
 * OTP Verification Screen — Real OTP Verification & Resend Timer
 * Figma: Auth / Verification (node 704:7485)
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius, Layout, Shadow } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';
import { useEventStore } from '../../constants/eventStore';

const OTP_LENGTH = 4;

export default function VerificationScreen() {
  const router = useRouter();
  const pendingVerification = useEventStore((state) => state.pendingVerification);
  const verifyOtp = useEventStore((state) => state.verifyOtp);
  const resendOtp = useEventStore((state) => state.resendOtp);

  const [otp, setOtp] = useState(['', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [errorMsg, setErrorMsg] = useState('');
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleOtpChange = (value: string, index: number) => {
    const clean = value.replace(/[^0-9]/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = clean;
    setOtp(newOtp);
    if (errorMsg) setErrorMsg('');
    if (clean && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    const newCode = resendOtp();
    setSecondsLeft(20);
    setOtp(['', '', '', '']);
    setErrorMsg('');
    inputRefs.current[0]?.focus();
    if (newCode) {
      Alert.alert('Đã gửi lại mã OTP', `Mã xác thực mới của bạn là: ${newCode}`);
    }
  };

  const handleContinue = () => {
    const entered = otp.join('');
    if (entered.length < OTP_LENGTH) {
      setErrorMsg('Vui lòng nhập đầy đủ 4 chữ số của mã OTP.');
      return;
    }

    const result = verifyOtp(entered);
    if (!result.ok) {
      setErrorMsg(result.error || 'Mã OTP không chính xác.');
      return;
    }

    router.replace('/(main)' as any);
  };

  return (
    <View style={styles.container}>
      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
      </TouchableOpacity>

      <Text style={styles.title}>Verification</Text>
      <Text style={styles.subtitle}>
        We've sent you the verification code to{' '}
        <Text style={styles.targetEmail}>
          {pendingVerification?.email || 'your email'}
        </Text>
      </Text>

      {pendingVerification?.code ? (
        <View style={styles.demoHintBox}>
          <Ionicons name="information-circle-outline" size={16} color={Colors.primary} />
          <Text style={styles.demoHintText}>
            Mã OTP hiện tại: <Text style={styles.demoCode}>{pendingVerification.code}</Text>
          </Text>
        </View>
      ) : null}

      {errorMsg ? (
        <View style={styles.errorBox}>
          <Ionicons name="alert-circle" size={18} color={Colors.coral} />
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      ) : null}

      {/* OTP Inputs */}
      <View style={styles.otpRow}>
        {Array.from({ length: OTP_LENGTH }).map((_, i) => (
          <TextInput
            key={i}
            ref={(ref) => {
              inputRefs.current[i] = ref;
            }}
            style={[styles.otpBox, otp[i] ? styles.otpBoxFilled : {}]}
            value={otp[i]}
            onChangeText={(v) => handleOtpChange(v, i)}
            onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
            selectionColor={Colors.primary}
          />
        ))}
      </View>

      {/* Continue Button */}
      <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
        <View style={{ width: 28 }} />
        <Text style={styles.continueBtnText}>CONTINUE</Text>
        <View style={styles.arrowCircle}>
          <Ionicons name="arrow-forward" size={16} color={Colors.white} />
        </View>
      </TouchableOpacity>

      {/* Resend */}
      <View style={styles.resendRow}>
        {secondsLeft > 0 ? (
          <>
            <Text style={styles.resendText}>Re-send code in </Text>
            <Text style={styles.resendTimer}>
              0:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}
            </Text>
          </>
        ) : (
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendTimer}>Re-send code</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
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
    marginBottom: Spacing.md,
  },
  targetEmail: {
    fontFamily: FontFamily.semiBold,
    color: Colors.textPrimary,
  },
  demoHintBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(86, 105, 255, 0.08)',
    borderRadius: BorderRadius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: Spacing.lg,
  },
  demoHintText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.primary,
  },
  demoCode: {
    fontFamily: FontFamily.bold,
    letterSpacing: 2,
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
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing['2xl'],
    gap: Spacing.md,
  },
  otpBox: {
    flex: 1,
    height: 56,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    fontFamily: FontFamily.bold,
    fontSize: FontSize.xl,
    color: Colors.textPrimary,
  },
  otpBoxFilled: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(86, 105, 255, 0.05)',
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary,
    borderRadius: 15,
    height: 58,
    paddingHorizontal: 14,
    marginHorizontal: Spacing.md,
    ...Shadow.lg,
    marginBottom: Spacing.xl,
  },
  continueBtnText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    color: Colors.white,
    letterSpacing: 1,
  },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3D56F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  resendText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  resendTimer: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.sm,
    color: Colors.primary,
  },
});
