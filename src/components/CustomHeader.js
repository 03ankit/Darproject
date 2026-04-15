import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Images } from '../constants/images';
import { fonts } from '../constants/fonts';
import { colors } from '../constants/colors';

const CustomHeader = ({ title = "Sign up" }) => {
  const navigation = useNavigation();

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>

        {/* Back + Title (LEFT aligned) */}
        <TouchableOpacity
          style={styles.left}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Image source={Images.back} style={styles.icon} />
          <Text style={styles.title}>{title}</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  safe: {
   // backgroundColor: colors.primary,
  },

  container: {
    height: 56, // ✅ fixed height
    justifyContent: 'center',
    borderBottomWidth: 1, // ✅ bottom line
    borderBottomColor: '#eee',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15, // small left spacing
  },

  icon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    marginRight: 10,
  },

  title: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: '#000',
  },
});