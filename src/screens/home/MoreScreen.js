import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/action';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/fonts';

export default function MoreScreen({ navigation }) {
  const dispatch = useDispatch();
  const user     = useSelector((state) => state.user);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            // ✅ Clear user + isLoggedIn from Redux (persisted)
            dispatch(logout());
            // Navigate back to Auth stack root
            navigation.reset({
              index: 0,
              routes: [{ name: 'Auth' }],
            });
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      {/* User Info */}
      {user?.name ? (
        <Text style={styles.name}>👋 Hello, {user.name}</Text>
      ) : (
        <Text style={styles.name}>👋 Hello!</Text>
      )}
      {user?.phone ? (
        <Text style={styles.phone}>
          {user.countryCode} {user.phone}
        </Text>
      ) : null}

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  name: {
    fontSize: 22,
    fontFamily: fonts.bold,
    marginBottom: 6,
    color: '#222',
  },
  phone: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: '#666',
    marginBottom: 40,
  },
  logoutBtn: {
    width: '100%',
    height: 52,
    backgroundColor: colors.primary,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: fonts.medium,
  },
});