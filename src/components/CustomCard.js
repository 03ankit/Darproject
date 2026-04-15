import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    Image,
    FlatList,
    TouchableOpacity,
    Dimensions,
    StyleSheet,
} from 'react-native';

//import styles from '../screens/home/HomeStyle';
import { Images } from '../constants/images';
import { colors } from '../constants/colors';
import { fonts } from '../constants/fonts';

const { width } = Dimensions.get('window');

const CARD_WIDTH = width - 35;




const CustomCard = ({ item, onPress }) => {
    const flatRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [liked, setLiked] = useState(false);

    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={onPress}
        >
            {/* 🔥 IMAGE SLIDER */}
            <View style={styles.imageBox}>
                <FlatList
                    ref={flatRef}
                    data={item.images}
                    horizontal
                    scrollEventThrottle={16}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_, i) => i.toString()}

                    snapToInterval={CARD_WIDTH}     // ✅ perfect snap
                    decelerationRate="fast"         // ✅ smooth glide
                    snapToAlignment="center"        // ✅ better feel
                    bounces={false}                 // ✅ no rubber effect
                    disableIntervalMomentum={true}  // ✅ stops correctly

                    getItemLayout={(data, index) => ({
                        length: CARD_WIDTH,
                        offset: CARD_WIDTH * index,
                        index,
                    })}

                    onMomentumScrollEnd={(e) => {
                        const index = Math.round(
                            e.nativeEvent.contentOffset.x / CARD_WIDTH
                        );
                        setActiveIndex(index);
                    }}

                    renderItem={({ item: img }) => (
                        <View style={{ width: CARD_WIDTH }}>
                            <Image
                                source={img}
                                style={styles.sliderImageFull}
                            />
                        </View>
                    )}
                />

                {/* 🔴 DISCOUNT */}
                {/* {item.discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              {item.discount}% Discount
            </Text>
          </View>
        )} */}

                {/* ❤️ HEART */}
                <TouchableOpacity
                    style={styles.wishlistBtn}
                    onPress={() => setLiked(!liked)}
                >
                    <Image
                        source={liked ? Images.likefill : Images.like}
                        style={[
                            styles.heartIcon,
                            { tintColor: liked ? colors.primary : colors.background }
                        ]}
                    />
                </TouchableOpacity>


                {/* ⭐ RATING */}
                <View style={styles.ratingBadge}>
                    <Image source={Images.star} style={styles.starIcon} />
                    <Text style={styles.ratingText}>
                        {item.rating} ({item.reviews})
                    </Text>
                </View>

                {/* 🔘 DOTS */}
                <View style={styles.dotsRow}>
                    {item.images.map((_, i) => (
                        <View
                            key={i}
                            style={[
                                styles.sliderDot,
                                i === activeIndex && styles.sliderDotActive,
                            ]}
                        />
                    ))}
                </View>
            </View>

            {/* 📄 CONTENT */}
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>


            {/* 💰 PRICE */}
            <View style={styles.priceRow}>
                {/* {item.oldPrice && (
                    <Text style={styles.oldPrice}>{item.oldPrice} SAR</Text>
                )} */}

                <Image source={Images.Saudi_Riyal} style={styles.currency} />
                <Text style={styles.price}>{item.price}</Text>
                <Text style={styles.perNight}>/ Night</Text>
            </View>

            {/* 🏠 FEATURES */}
            <View style={styles.featuresRow}>
                <View style={styles.featureItem}>
                    <Text style={styles.featureText}>Total of (1 Night)</Text>
                </View>
                <View style={styles.featureItem}>
                    <Image source={Images.Saudi_Riyal} style={styles.currency} />
                    <Text style={styles.featureText}> {item.price}</Text>
                </View>
                <View style={styles.featureItem}>
                    <Image source={Images.clock} style={styles.currency}/>                
                </View>
                <View style={styles.featureItem}>
                 <Image source={Images.money} style={styles.currency}/>    
                </View>
            </View>

        </TouchableOpacity>
    );
};

export default CustomCard;


const styles = StyleSheet.create({


    card: {
        height: '410',
        width: width -35,
        marginBottom: 20,
        alignSelf: 'center',
        backgroundColor: colors.secondary,
        borderRadius: 30,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
    },

    imageBox: {
        height: 250,
        width: '100%',
        //   overflow: 'hidden',   // ✅ VERY IMPORTANT
        //   borderTopLeftRadius: 30,
        //   borderTopRightRadius: 30,
    },

    discountBadge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
        position: 'absolute',
        top: 12,
        left: 12,
    },

    discountText: {
        color: colors.secondary,
        fontSize: 11,
        fontFamily: fonts.medium,
    },

    wishlistBtn: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',

    },

    heartIcon: {
        width: 16,
        height: 16,
        resizeMode: 'contain',
        tintColor: colors.darkgray,
    },

    dotsRow: {
        flexDirection: 'row',
        gap: 4,
        position: 'absolute',
        bottom: 12,
        left: 12,
    },

    // Renamed from 'dot' to avoid conflict with banner slider dot
    sliderDot: {
        width: 24,
        height: 5,
        borderRadius: 3,
        backgroundColor: colors.secondary,
        opacity: 0.4,
    },

    sliderDotActive: {
        opacity: 1,
    },

    sliderImage: {
        width: width,
        height: 300,
        resizeMode: 'cover',
        //  borderBottomLeftRadius: 30,
        //  borderBottomRightRadius: 30,
    },

    sliderImageFull: {
        width: '100%',
        height: 250,
        resizeMode: 'cover',
        borderRadius: 35,

    },

    ratingBadge: {
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: colors.secondary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 10,
        position: 'absolute',
        bottom: 12,
        right: 12,
    },

    ratingText: {
        fontSize: 12,
        fontFamily: fonts.medium,
        color: colors.black,
    },

    starIcon: {
        width: 12,
        height: 12,
        resizeMode: 'contain',
        tintColor: colors.black,
    },
    title: {
        fontSize: 14,
        fontFamily: fonts.bold,
        color: colors.black,
        marginTop: 12,
        paddingHorizontal: 14,
    },

    subtitle: {
        fontSize: 12,
        fontFamily: fonts.regular,
        color: colors.darkgray,
        marginTop: 2,
        paddingHorizontal: 14,
    },

    featuresRow: {
        flexDirection: 'row',
        gap: 1,
        paddingHorizontal: 14,
    },

    featureItem: {
        paddingHorizontal: 8,
        //paddingVertical: 4,
        // backgroundColor: colors.graybackground,
        // borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        //gap: 4,
    },

    // featureIcon: {
    //     width: 20,
    //     height: 20,
    //     tintColor: colors.black,
    //     resizeMode: 'contain',
    // },

    featureText: {
        fontSize: 15,
        color: colors.black,
        fontFamily: fonts.medium,
    },

    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
        paddingHorizontal: 14,
        paddingBottom: 14,
        marginTop: 10,
    },

    oldPrice: {
        fontSize: 13,
        color: colors.lightgray,
        textDecorationLine: 'line-through',
        fontFamily: fonts.regular,
    },
    currency: {
        width: 20,
        height: 20,
       resizeMode:'stretch',
        tintColor: colors.black,
    },

    price: {
        fontSize: 20,
        fontFamily: fonts.bold,
        color: colors.black,
    },

    perNight: {
        fontSize: 15,
        color: colors.darkgray,
        fontFamily: fonts.regular,
    },

    sliderImage: {
        width: 300,
        height: 180,
        borderRadius: 12,
    },

   






})