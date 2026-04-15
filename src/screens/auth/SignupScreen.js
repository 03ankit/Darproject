import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import CustomHeader from '../../components/CustomHeader';
import CustomInput from '../../components/CustomInput';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/fonts';
import KeyboardScrollWrapper from '../../components/KeyboardScrollWrapper';
import CheckBox from '@react-native-community/checkbox';
import { CountryPicker } from 'react-native-country-codes-picker';
import { setAuthForm } from '../../redux/action';

export default function SignupScreen({ navigation }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    password: '',
    confirmPassword: '',
    accepted: false,
  });

  const [error, setError] = useState({});
  const [showPicker, setShowPicker] = useState(false);
  const [pickerType, setPickerType] = useState('phone'); // 🔥 control

  const [countryCode, setCountryCode] = useState('+91');

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (error[key]) setError(prev => ({ ...prev, [key]: '' }));
  };

  // 🔥 VALIDATION
  const handleSignup = () => {
    let errors = {};

    if (!form.name.trim()) errors.name = 'Name required';
    else if (!/^[A-Za-z ]+$/.test(form.name)) errors.name = 'Only letters';

    if (!form.email.trim()) errors.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Invalid email';

    if (!form.phone.trim()) errors.phone = 'Phone required';
    else if (!/^[0-9]{10,15}$/.test(form.phone)) errors.phone = 'Invalid phone';

    if (!form.country) errors.country = 'Select country';

    if (!form.password) errors.password = 'Password required';
    else if (form.password.length < 6) errors.password = 'Min 6 chars';

    if (form.confirmPassword !== form.password)
      errors.confirmPassword = 'Passwords not match';

    if (!form.accepted) errors.accepted = 'Accept terms';

    setError(errors);

    if (Object.keys(errors).length === 0) {
      // Save full form data to Redux (persisted via redux-persist)
      dispatch(setAuthForm({
        name:        form.name,
        email:       form.email,
        phone:       form.phone,
        country:     form.country,
        countryCode: countryCode,
      }));
      // Pass formatted phone to OTP screen for display
      navigation.navigate('OTP', { phone: `${countryCode} ${form.phone}` });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <CustomHeader title="Sign up" />

      <KeyboardScrollWrapper>
        <View style={styles.container}>

          <Text style={styles.heading}>Create an account</Text>
          <Text style={styles.sub}>Let’s get started now</Text>

          <CustomInput
            label="Full name"
            value={form.name}
            placeholder="Enter your name"
            onChangeText={text => handleChange('name', text)}
            error={error.name}
          />

          <CustomInput
            label="Email"
            value={form.email}
            placeholder="Enter your email address"
            onChangeText={text => handleChange('email', text)}
            keyboardType="email-address"
            error={error.email}
          />

          {/* 📱 PHONE */}
          <Text style={styles.label}>Phone number</Text>
          <View style={[styles.phoneContainer, error.phone && styles.errorBorder]}>

            <TouchableOpacity
              style={styles.countryBox}
              onPress={() => {
                setPickerType('phone');
                setShowPicker(true);
              }}
            >
              <Text>{countryCode}</Text>
              <Text>▼</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TextInput
              style={styles.phoneInput}
              value={form.phone}
              placeholder="Mobile number"
              onChangeText={text =>
                handleChange('phone', text.replace(/[^0-9]/g, ''))
              }
              keyboardType="phone-pad"
              placeholderTextColor="#999"
            />
          </View>
          {error.phone && <Text style={styles.error}>{error.phone}</Text>}

          {/* 🌍 COUNTRY */}
          <Text style={styles.label}>Country</Text>
          <TouchableOpacity
            placeholder="Select your country"
            style={[styles.countryInput, error.country && styles.errorBorder]}
            onPress={() => {
              setPickerType('country');
              setShowPicker(true);
            }}
          >
            <Text style={{ color: form.country ? '#000' : '#999' }}>
              {form.country || 'Select your country'}
            </Text>
            <Text>▼</Text>
          </TouchableOpacity>
          {error.country && <Text style={styles.error}>{error.country}</Text>}

          {/* PASSWORD */}
          <CustomInput
            label="Password"
            value={form.password}
            placeholder="Enter password"
            onChangeText={text => handleChange('password', text)}
            secureTextEntry
            error={error.password}
          />

          <CustomInput
            label="Confirm Password"
            value={form.confirmPassword}
            placeholder="Confirm password"
            onChangeText={text => handleChange('confirmPassword', text)}
            secureTextEntry
            error={error.confirmPassword}
          />

          {/* TERMS */}
          <View style={styles.row}>
            <CheckBox
              value={form.accepted}
              tintColors={{ true: colors.black, false: colors.black }}
              onValueChange={val => handleChange('accepted', val)}
            />
            <Text style={styles.terms}>
              I agree with terms & conditions
            </Text>
          </View>
          {error.accepted && <Text style={styles.error}>{error.accepted}</Text>}

          {/* BUTTON */}
          <TouchableOpacity style={styles.btn} onPress={handleSignup}>
            <Text style={styles.btnText}>Sign up</Text>
          </TouchableOpacity>

        </View>
      </KeyboardScrollWrapper>

      {/* 🔥 SINGLE PICKER */}
      <CountryPicker
        show={showPicker}
        onBackdropPress={() => setShowPicker(false)}
        pickerButtonOnPress={(item) => {
          if (pickerType === 'phone') {
            setCountryCode(item.dial_code);
          } else {
            handleChange('country', item.name?.en || item.name);
          }
          setShowPicker(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
   flex:1,
   paddingHorizontal:20,
  },

  heading: {
    fontSize: 24,
    fontFamily: fonts.bold,
    marginBottom: 5,
  },

  sub: {
    color: '#777',
    marginBottom: 20,
    fontFamily: fonts.regular,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  checkbox: {
    width: 18,
    height: 18,
    backgroundColor: colors.primary,
    borderRadius: 4,
    marginRight: 8,
  },

  terms: {
    fontSize: 13,
    fontFamily: fonts.regular,
  },

  btn: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: fonts.medium,
  },
  label: {
  fontSize: 14,
  fontFamily: fonts.medium,
  marginBottom: 6,
  marginTop:5,
},

phoneContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 12,
  height: 55,
},

countryBox: {
  width: 80,
  height: '100%',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
},

countryText: {
  fontSize: 14,
  fontFamily: fonts.regular,
},

divider: {
  width: 1,
  height: '70%',
  backgroundColor: '#ccc',
},

phoneInput: {
  flex: 1,
  paddingHorizontal: 15,
  fontSize: 15,
  fontFamily: fonts.regular,
},

error: {
  color: 'red',
  fontSize: 12,
  marginTop: 4,
  alignSelf: 'flex-end',
},
countryInput: {
  height: 55,
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 12,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: 15,
  marginBottom:20,
},

countryValue: {
  fontSize: 15,
  fontFamily: fonts.regular,
  color: '#000',
},

arrow: {
  fontSize: 14,
  color: '#000',
},
errorBorder: {
  borderColor: 'red',
},
});