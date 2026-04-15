import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { Images } from '../../constants/images';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/fonts';
import { CountryPicker } from 'react-native-country-codes-picker';
import { SafeAreaView } from "react-native-safe-area-context";
import { setAuthForm } from '../../redux/action';





const LoginScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [error, setError] = useState({});




  const handleLogin = () => {
    let errors = {};

    // 1. Empty
    if (!phone.trim()) {
      errors.phone = 'Phone number is required';
    }

    // 2. Spaces check
    else if (phone.includes(' ')) {
      errors.phone = 'Spaces not allowed';
    }

    // 3. Only numbers check
    else if (!/^[0-9]+$/.test(phone)) {
      errors.phone = 'Only numbers allowed';
    }

    // 4. Length check
    else if (phone.length < 10) {
      errors.phone = 'Minimum 10 digits required';
    }

    // 5. Max check
    else if (phone.length > 15) {
      errors.phone = 'Too many digits';
    }

    setError(errors);

    // ✅ Only navigate if NO error
    if (Object.keys(errors).length === 0) {
      // Save to Redux (persisted via redux-persist)
      dispatch(setAuthForm({ phone, countryCode }));
      // Pass full phone string to OTP screen for display
      navigation.navigate('OTP', { phone: `${countryCode} ${phone}` });
    }
  };


  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'top']}>
      <View style={styles.container}>

        {/* Top Row */}
        <View style={styles.topRow}>
          <Image
            source={Images.logo}
            style={styles.logo}
          />
          <TouchableOpacity style={styles.skip} onPress={() => navigation.navigate('BottomTab')}>
            <Text style={styles.skip}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={styles.title}>Welcome back!</Text>
        <Text style={styles.subtitle}>login to continue</Text>

        {/* Phone Input */}
        <View>

          {/* Row */}
          <View style={styles.inputRow}>
            <TouchableOpacity
              style={styles.countryBox}
              onPress={() => setShowCountryPicker(true)}
            >
              <CountryPicker
                show={showCountryPicker}
                onBackdropPress={() => setShowCountryPicker(false)}
                pickerButtonOnPress={(item) => {
                  setCountryCode(item.dial_code);
                  setShowCountryPicker(false);
                }}
              />
              <Text style={styles.countryText}>{countryCode}</Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Enter Number"
              placeholderTextColor={colors.black}
              maxLength={15}
              value={phone}
              onChangeText={(text) => {
                setPhone(text);
                if (error.phone) setError(prev => ({ ...prev, phone: '' }));
              }}
              keyboardType="phone-pad"
              style={[
                styles.input,
                error.phone && { borderColor: colors.primary }
              ]}
            />
          </View>

          {/* ✅ Error BELOW + RIGHT */}
          {error.phone && (
            <Text style={styles.errorText}>{error.phone}</Text>
          )}

        </View>

        {/* Login Button */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        {/* Divider */}
        <Text style={styles.or}>or</Text>

        {/* Google Button */}
        <TouchableOpacity style={styles.socialBtn}>
          <Image
            source={Images.google}
            style={styles.icon}
          />
          <Text style={styles.socialText}>Continue with Google</Text>
        </TouchableOpacity>

        {/* Apple Button */}
        <TouchableOpacity style={styles.socialBtn}>
          <Image
            source={Images.apple}
            style={styles.icon}
          />
          <Text style={styles.socialText}>Continue with Apple</Text>
        </TouchableOpacity>

        {/* Signup */}
        <View style={styles.bottom}>
          <Text style={styles.bottomText}>Don’t have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signup}>Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    //backgroundColor: '#fff',
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    marginTop: "10%",
    width: 80,
    height: 45,
    resizeMode: 'contain',
  },

  skip: {

    fontSize: 15,
    fontFamily: fonts.bold,
  },

  title: {
    fontSize: 25,
    fontFamily: fonts.bold,
    marginTop: 30,
  },

  subtitle: {
    fontSize: 16,
    color: '#777',
    fontFamily: fonts.regular,
    marginBottom: 30,
  },

  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },

  countryBox: {
    width: 80,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
  },

  countryText: {
    fontSize: 15,
    fontFamily: fonts.regular,
  },

  input: {
    width: "75%",
    height: "100%",
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 20,
    fontSize: 16,
  },

  loginBtn: {
    height: 50,
    justifyContent: 'center',
    backgroundColor: colors.primary,
    // padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 30,
  },

  loginText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: fonts.medium,
  },

  errorText: {
    alignSelf: 'flex-end',
    color: 'red',
    fontSize: 12,
    marginTop: 2,
    textAlign: 'left',
  },

  or: {
    textAlign: 'center',
    marginVertical: 20,
    color: '#777',
  },

  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 30,
    padding: 15,
    marginBottom: 15,
    justifyContent: "flex-start",
  },

  icon: {
    width: 22,
    height: 22,
    marginRight: 50,
  },

  socialText: {
    fontSize: 15,
    fontFamily: fonts.regular,
  },

  bottom: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    alignItems: 'center',
  },

  bottomText: {
    color: '#777',
    fontFamily: fonts.regular,
  },

  signup: {
    color: colors.primary,
    fontFamily: fonts.medium,
    marginTop: 5,
  },
});