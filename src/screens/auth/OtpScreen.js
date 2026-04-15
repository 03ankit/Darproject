import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/fonts';
import KeyboardScrollWrapper from '../../components/KeyboardScrollWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { setUser } from '../../redux/action';

export default function OtpScreen({ navigation, route }) {
  const { phone } = route.params || {};
  const dispatch  = useDispatch();
  // Pull the form data that was saved in Redux before navigating here
  const authForm  = useSelector((state) => state.authForm);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);

  const inputs = useRef([]);

  // ⏱ Timer
  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // 🔢 Handle OTP input
  const handleChange = (text, index) => {
  if (!/^[0-9]?$/.test(text)) return;

  const newOtp = [...otp];
  newOtp[index] = text;
  setOtp(newOtp);

  // 👉 Move to next input
  if (text && index < 3) {
    inputs.current[index + 1].focus();
  }

  // 🔥 AUTO HIDE KEYBOARD ON LAST DIGIT
  if (text && index === 3) {
    Keyboard.dismiss();
  }
};

  // ⬅️ Backspace
  const handleBackspace = (index) => {
    if (index > 0 && !otp[index]) {
      inputs.current[index - 1].focus();
    }
  };

  const handleContinue = () => {
    const code = otp.join('');
    if (code.length === 4) {
      // ✅ Save the user to Redux (marks isLoggedIn: true via reducer)
      // authForm holds data from Signup (name, email, phone, country)
      // or Login (phone, countryCode only)
      dispatch(setUser({
        name:        authForm.name        || '',
        email:       authForm.email       || '',
        phone:       authForm.phone       || '',
        countryCode: authForm.countryCode || '',
        country:     authForm.country     || '',
        verifiedAt:  Date.now(),
      }));
      // Navigate to main app — MainNavigator will now show BottomTab
      navigation.reset({
        index: 0,
        routes: [{ name: 'BottomTab' }],
      });
    }
  };

  const handleResend = () => {
    setTimer(30);
    // call resend API
  };

  return (
    // <KeyboardScrollWrapper>
    <SafeAreaView edges={['top','bottom']} style={{flex:1}}>
      <View style={styles.container}>

        <Text style={styles.title}>OTP Verification</Text>

        <Text style={styles.sub}>
          A verification code was sent to
        </Text>

        <Text style={styles.phone}>
          {phone}
        </Text>

        {/* 🔢 OTP BOXES */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={styles.otpBox}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              keyboardType="number-pad"
              maxLength={1}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === 'Backspace') {
                  handleBackspace(index);
                }
              }}
            />
          ))}
        </View>

        {/* INFO */}
        <Text style={styles.info}>
          If you haven’t received the verification code yet,
          click the button below to resend the code:
        </Text>

        {/* TIMER */}
        <Text style={styles.timer}>
          00:{timer < 10 ? `0${timer}` : timer}
        </Text>

        {/* RESEND */}
        <TouchableOpacity
          style={styles.resendBtn}
          disabled={timer !== 0}
          onPress={handleResend}
        >
          <Text style={styles.resendText}>Resend OTP</Text>
        </TouchableOpacity>

        {/* CONTINUE */}
       <View style={{ width: '100%', marginTop: 'auto', paddingBottom: 20 }}>
  <TouchableOpacity
    style={[
      styles.continueBtn,
      { opacity: otp.join('').length < 4 ? 0.5 : 1 }
    ]}
    onPress={handleContinue}
    disabled={otp.join('').length < 4}
  >
    <Text style={styles.continueText}>Continue</Text>
  </TouchableOpacity>
</View>

      </View>
      </SafeAreaView>
    // {/* </KeyboardScrollWrapper> */}
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 20,
    fontFamily: fonts.bold,
    marginTop: 30,
  },

  sub: {
    marginTop: 10,
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },

  phone: {
    color: colors.primary,
    marginTop: 5,
    fontSize: 14,
    fontFamily: fonts.medium,
  },

  otpContainer: {
    flexDirection: 'row',
    marginTop: 30,
    gap: 10,
  },

  otpBox: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#F7F7F7',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 20,
    fontFamily: fonts.bold,
  },

  info: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 13,
    color: '#666',
    paddingHorizontal: 10,
  },

  timer: {
    marginTop: 15,
    color: colors.primary,
    fontSize: 14,
    fontFamily: fonts.medium,
  },

  resendBtn: {
    marginTop: 20,
    width: '100%',
    height: 55,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  resendText: {
    color: colors.primary,
    fontFamily: fonts.medium,
  },

  continueBtn: {
  width: '100%',
  height: 55,
  backgroundColor: colors.primary,
  marginTop: 20,
  borderRadius: 30,
  alignItems: 'center',
  justifyContent: 'center',
},

  continueText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: fonts.medium,
  },
});