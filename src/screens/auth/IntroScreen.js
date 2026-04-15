import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { setIntroSeen } from '../../redux/action';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../../constants/colors';
import { fonts } from '../../constants/fonts';
import { Images } from '../../constants/images';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    image: Images.intro1,
    tag: 'DISCOVER',
    text: 'We help you find unique',
    highlight: 'accommodation',
    connector: '&',
    highlight2: 'experience',
    suffix: 'worldwide.',
  },
  {
    image: Images.intro2,
    tag: 'EXPLORE',
    text: 'Discover amazing',
    highlight: 'places',
    suffix: 'around the world.',
  },
  {
    image: Images.intro3,
    tag: 'BOOK',
    text: 'Book your',
    highlight: 'dream stay',
    suffix: 'easily and fast.',
  },
];

const Dot = ({ active }) => (
  <View style={[styles.dot, active ? styles.dotActive : styles.dotInactive]} />
);

const IntroScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [index, setIndex] = useState(0);
  const swiperRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const currentSlide = SLIDES[index];

  const animateText = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 120, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 280, useNativeDriver: true }),
    ]).start();
  };

  const handleDone = () => {
    // Persist the flag via Redux + redux-persist (no manual AsyncStorage needed)
    dispatch(setIntroSeen());
    navigation.replace('Login');
  };

  const handleNext = () => {
    if (index === SLIDES.length - 1) {
      handleDone();
    } else {
      animateText();
      swiperRef.current?.scrollToIndex({ index: index + 1 });
    }
  };

  return (
    <View style={styles.container}>
      

      {/* ── IMAGES ONLY inside swiper ── */}
      <SwiperFlatList
        ref={swiperRef}
        showPagination={false}
        scrollEnabled={true}
        onChangeIndex={({ index: i }) => {
          animateText();
          setIndex(i);
        }}
        style={StyleSheet.absoluteFill}
      >
        {SLIDES.map((item, i) => (
          <ImageBackground
            key={i}
            source={item.image}
            style={styles.slide}
            resizeMode="cover"
          />
        ))}
      </SwiperFlatList>

      {/* ── FIXED GRADIENT OVERLAY ── */}
      <LinearGradient
        colors={[
          'rgba(0,0,0,0.20)',
          'rgba(0,0,0,0.0)',
          'rgba(20,17,14,0.55)',
          'rgba(20,17,14,0.94)',
        ]}
        locations={[0, 0.25, 0.58, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      {/* ── FIXED SKIP BUTTON ── */}
      <TouchableOpacity style={styles.skipWrapper} onPress={handleDone} activeOpacity={0.7}>
        <View style={styles.skipPill}>
          <Text style={styles.skipText}>Skip</Text>
        </View>
      </TouchableOpacity>

      {/* ── FIXED BOTTOM CONTENT: only text fades, button stays solid ── */}
      <View style={styles.bottomContent}>

        {/* Text block fades on slide change */}
        <Animated.View style={{ opacity: fadeAnim }}>

          <Text style={styles.headline}>
            {currentSlide.text}{' '}
            <Text style={styles.highlight}>{currentSlide.highlight}</Text>
            {currentSlide.connector ? (
              <>
                {' '}{currentSlide.connector}{' '}
                <Text style={styles.highlight}>{currentSlide.highlight2}</Text>
                {' '}
              </>
            ) : ' '}
            <Text style={styles.headlineSuffix}>{currentSlide.suffix}</Text>
          </Text>
        </Animated.View>

        {/* Nav row: dots + Next — NEVER re-mounts, button is always stable */}
        <View style={styles.navRow}>
          <View style={styles.dots}>
            {SLIDES.map((_, di) => (
              <Dot key={di} active={di === index} />
            ))}
          </View>

          <TouchableOpacity
            style={styles.nextBtn}
            onPress={handleNext}
            activeOpacity={0.85}
            
          >
            
              <Text style={styles.nextText}>
                {index === SLIDES.length - 1 ? 'Get Started' : 'Next'}
              </Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
};

export default IntroScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //backgroundColor: colors.background,
  },

  slide: {
    width,
    height,
  },

  // ── Skip ─────────────────────────────────────────────────
  skipWrapper: {
    position: 'absolute',
    top: 56,
    right: 20,
    zIndex: 20,
    
  },
  skipPill: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  skipText: {
    color: colors.black,
    fontSize: 13,
    fontFamily: fonts.medium,
    letterSpacing: 0.3,
  },

  // ── Bottom block ─────────────────────────────────────────
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 28,
    paddingBottom: 52,
    zIndex: 10,
  },

  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
  },
  tagAccent: {
    width: 22,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.accent,
  },
  tagText: {
    color: colors.accent,
    fontSize: 11,
    fontFamily: fonts.bold,
    letterSpacing: 3,
  },

  headline: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 34,
    lineHeight: 44,
    fontFamily: fonts.bold,
    marginBottom: 36,
  },
  highlight: {
    color: colors.accent,
    fontFamily: fonts.bold,
  },
  headlineSuffix: {
    color: 'rgba(255,255,255,0.95)',
    fontFamily: fonts.bold,
  },

  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dots: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  dot: {
    borderRadius: 4,
    height: 4,
  },
  dotActive: {
    width: 28,
    backgroundColor: colors.accent,
  },
  dotInactive: {
    width: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  nextBtn: {
    paddingVertical: 9,
    paddingHorizontal: 24,
    borderRadius: 30,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 10,
    backgroundColor:colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // nextGradient: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   paddingVertical: 15,
  //   paddingHorizontal: 28,
  //   backgroundColor:colors.primary,
  //   gap: 8,
  // },
  nextText: {
    color: colors.secondary,
    fontSize: 15,
    fontFamily: fonts.semiBold,
    letterSpacing: 0.3,
  },
});