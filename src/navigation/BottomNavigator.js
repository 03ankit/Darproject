import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../constants/colors';
import { Images } from '../constants/images';
import { fonts } from '../constants/fonts';

import {
  HomeNavigator,
  SavedNavigator,
  TripsNavigator,
  InboxNavigator,
  MoreNavigator,
} from './Navigator';

const Tab = createBottomTabNavigator();

// ─── Constants ─────────────────────────────
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TAB_BAR_HEIGHT = 70;
const CENTER_BTN_SIZE = 62;
const CENTER_SLOT_W = 90;

// ─── Custom Tab Bar ────────────────────────
const CustomTabBar = ({ state, navigation }) => {
  const activeIndex = state.index;

  const tabs = [
    { name: 'Home', label: 'Explore', icon: Images.search},
    { name: 'Saved', label: 'Saved', icon: Images.like },
    { name: 'Trips', label: 'Trips', icon: Images.centerimage },
    { name: 'Inbox', label: 'Inbox', icon: Images.message },
    { name: 'More', label: 'More', icon: Images.more },
  ];

  return (
  
      <View style={styles.container} >
      {/* Background Curve */}
      <Image
        source={Images.bottom}
        style={styles.bgImage}
        
      />

      {/* Center Button */}
      <View style={styles.centerBtnWrapper} pointerEvents="box-none">
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.centerButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Image source={Images.centerimage} style={styles.centerIcon} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {tabs.map((tab, index) => {
          const isActive = activeIndex === index;
          const isCenter = index === 2;

          if (isCenter) {
            return (
              <TouchableOpacity
                key={index}
                style={styles.centerSlot}
                onPress={() => navigation.navigate(tab.name)}
              >
                <Text
                  style={[
                    styles.label,
                    {
                      color: isActive ? colors.primary : colors.black,
                      marginTop: 38,
                    },
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={index}
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() => navigation.navigate(tab.name)}
            >
              <Image
                source={tab.icon}
                style={[
                  styles.icon,
                  { tintColor: isActive ? colors.primary : colors.black },
                ]}
              />
              <Text
                style={[
                  styles.label,
                  { color: isActive ? colors.primary : colors.black },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      </View>
  );
};

// ─── Navigator ─────────────────────────────
export default function BottomNavigator() {
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'transparent'}} edges={['bottom']}>
    <Tab.Navigator
     screenOptions={{
  headerShown: false,
  tabBarStyle: { 
    backgroundColor: 'transparent', 
    borderTopWidth: 0, 
    elevation: 0,        // ✅ removes Android shadow
    shadowOpacity: 0,    // ✅ removes iOS shadow
  },
}}
      tabBar={(props) => <CustomTabBar {...props}  /> }
    >
      <Tab.Screen name="Home" component={HomeNavigator} />
      <Tab.Screen name="Saved" component={SavedNavigator} />
      <Tab.Screen name="Trips" component={TripsNavigator} />
      <Tab.Screen name="Inbox" component={InboxNavigator} />
      <Tab.Screen name="More" component={MoreNavigator} />
    </Tab.Navigator>
    </SafeAreaView>
  );
}

// ─── Styles ────────────────────────────────
const styles = StyleSheet.create({

 container: {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: 'transparent',
  elevation: 0,          // ✅ add this
},
  // safeArea: {
  //   height: TAB_BAR_HEIGHT + 10,
  //   width: SCREEN_WIDTH,
  //   justifyContent: 'flex-end',
  // },

  bgImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: SCREEN_WIDTH,
    height: TAB_BAR_HEIGHT,

    shadowColor:colors.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 10,
  },

  tabRow: {
  height: TAB_BAR_HEIGHT,
  flexDirection: 'row',
  alignItems: 'center',
  paddingBottom: 8,
  backgroundColor: 'transparent',
  elevation: 0,          // ✅ add this
},

  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    width: 22,
    height: 22,
    marginBottom: 2,
    resizeMode: 'contain',
  },

  label: {
    fontSize: 11,
    fontFamily: fonts.regular,
    marginTop: 2,
  },

  // Center Button
  centerBtnWrapper: {
    position: 'absolute',
    bottom: TAB_BAR_HEIGHT - CENTER_BTN_SIZE / 2 + 5,
    left: SCREEN_WIDTH / 2 - CENTER_BTN_SIZE / 2,
    width: CENTER_BTN_SIZE,
    height: CENTER_BTN_SIZE,
    zIndex: 99,
  },

  centerButton: {
    width: CENTER_BTN_SIZE,
    height: CENTER_BTN_SIZE,
    borderRadius: CENTER_BTN_SIZE / 2,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',

    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 25,
  },

  centerIcon: {
    width: 28,
    height: 28,
    tintColor: '#fff',
  },

  centerSlot: {
    width: CENTER_SLOT_W,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 6,
  },
});