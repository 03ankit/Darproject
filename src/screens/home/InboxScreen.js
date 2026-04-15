import React, { useState, useRef, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    Animated,
    StatusBar,
} from 'react-native';

import styles from './HomeStyle';
import { colors } from '../../constants/colors';
import { Images } from '../../constants/images';
import LinearGradient from 'react-native-linear-gradient';
import FilterModal from './FilterModal';

// ─── CONSTANTS ────────────────────────
const { width } = Dimensions.get('window');
const BANNER_HEIGHT = 230; // match your bannerImage height in styles

// ─── STATIC DATA ──────────────────────
const CATEGORIES = [
    { name: 'Parks', icon: Images.parks },
    { name: 'Historical', icon: Images.historical },
    { name: 'Farms', icon: Images.farms },
    { name: 'Trending', icon: Images.trending },
    { name: 'Pools', icon: Images.pools },
];

const CITIES = [
    { id: '1', name: 'Riyadh', image: Images.intro1, count: '30,500 Properties' },
    { id: '2', name: 'Jeddah', image: Images.intro2, count: '15,500 Properties' },
    { id: '3', name: 'Dammam', image: Images.intro3, count: '10,000 Properties' },
];

const PROPERTIES = [
    {
        id: '1',
        title: 'King Abdullah Economic City',
        subtitle: 'Durrat Al Arous – Fun Beach Chalet',
        images: [Images.intro1, Images.intro2, Images.intro3],
        rating: 4.8, reviews: 50, beds: 1,
        area: 1000, guests: 4, price: 2500, oldPrice: 3000, discount: 50,
    },
    {
        id: '2',
        title: 'Al Khobar Waterfront Villa',
        subtitle: 'Half Moon Bay – Private Pool Villa',
        images: [Images.intro1, Images.intro2, Images.intro3],
        rating: 4.6, reviews: 38, beds: 3,
        area: 2400, guests: 8, price: 4500, oldPrice: null, discount: null,
    },
    {
        id: '3',
        title: 'Riyadh Luxury Retreat',
        subtitle: 'Al Malqa – Rooftop Garden Suite',
        images: [Images.intro1, Images.intro2, Images.intro3],
        rating: 4.9, reviews: 72, beds: 2,
        area: 1800, guests: 6, price: 3200, oldPrice: 4000, discount: 20,
    },
];

// ─── SEARCH BAR ───────────────────────
const SearchBar = ({ onPress }) => (
    <TouchableOpacity style={styles.searchBar} onPress={onPress} activeOpacity={0.8}>
        <Image source={Images.search} style={styles.searchIcon} />
        <View style={{ flex: 1 }}>
            <Text style={styles.searchTitle}>Where to stay?</Text>
            <Text style={styles.searchSubtitle}>Choose or search your destination</Text>
        </View>
    </TouchableOpacity>
);

// ─── BANNER SLIDER ────────────────────
const HeaderSlider = () => {
    const scrollRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const BANNER_IMAGES = [Images.banner, Images.intro3];

    return (
        <View>
            <ScrollView
                ref={scrollRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={(e) => {
                    const index = Math.round(e.nativeEvent.contentOffset.x / width);
                    setActiveIndex(index);
                }}
            >
                {BANNER_IMAGES.map((img, i) => (
                    <Image key={i} source={img} style={styles.bannerImage} />
                ))}
            </ScrollView>

            <View style={styles.dotsContainer}>
                {BANNER_IMAGES.map((_, i) => (
                    <View key={i} style={[styles.dot, i === activeIndex && styles.activeDot]} />
                ))}
            </View>
        </View>
    );
};

// ─── CITY CARD ────────────────────────
const CityCard = ({ item }) => (
    <View style={styles.cityCard}>
        <Image source={item.image} style={styles.cityImage} />
        <LinearGradient colors={['transparent', colors.black]} style={styles.cityGradient} />
        <View style={styles.cityTextContainer}>
            <Text style={styles.cityName}>{item.name}</Text>
            <Text style={styles.cityCount}>{item.count}</Text>
        </View>
    </View>
);

// ─── PROPERTY CARD ────────────────────
const PropertyCard = ({ item }) => {
    const flatListRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <View style={styles.card}>

            <View style={styles.imageBox}>
                <FlatList
                    ref={flatListRef}
                    data={item.images}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_, i) => i.toString()}
                    onMomentumScrollEnd={(e) => {
                        const index = Math.round(e.nativeEvent.contentOffset.x / 300);
                        setActiveIndex(index);
                    }}
                    renderItem={({ item: img }) => (
                        <Image source={img} style={styles.sliderImage} />
                    )}
                />

                {item.discount && (
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{item.discount}% Discount</Text>
                    </View>
                )}

                <TouchableOpacity style={styles.wishlistBtn} activeOpacity={0.8}>
                    <Image source={Images.like} style={styles.heartIcon} />
                </TouchableOpacity>

                <View style={styles.dotsRow}>
                    {item.images.map((_, i) => (
                        <View key={i} style={[styles.sliderDot, i === activeIndex && styles.sliderDotActive]} />
                    ))}
                </View>

                <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>⭐ {item.rating} ({item.reviews})</Text>
                </View>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>

            <View style={styles.featuresRow}>
                <View style={styles.featureItem}>
                    <Image source={Images.pools} style={styles.featureIcon} />
                    <Text style={styles.featureText}>{item.beds} Bed</Text>
                </View>
                <View style={styles.featureItem}>
                    <Image source={Images.house} style={styles.featureIcon} />
                    <Text style={styles.featureText}>{item.area} sqft</Text>
                </View>
                <View style={styles.featureItem}>
                    <Image source={Images.furniture} style={styles.featureIcon} />
                    <Text style={styles.featureText}>{item.guests} Guests</Text>
                </View>
            </View>

            <View style={styles.priceRow}>
                {item.oldPrice && (
                    <Text style={styles.oldPrice}>{item.oldPrice} SAR</Text>
                )}
                <Text style={styles.price}>{item.price} SAR</Text>
                <Text style={styles.perNight}>/ Night</Text>
            </View>

        </View>
    );
};

// ─── CATEGORIES ROW ───────────────────
const CategoryRow = ({ activeCategory, onSelect }) => (
    <View style={styles.categoryRow}>
        {CATEGORIES.map((item, index) => {
            const isActive = activeCategory === index;
            return (
                <TouchableOpacity
                    key={index}
                    style={styles.categoryWrapper}
                    onPress={() => onSelect(index)}
                    activeOpacity={0.8}
                >
                    <View style={[
                        styles.categoryItem,
                        {
                            borderColor: isActive ? colors.primary : colors.gray,
                            backgroundColor: colors.secondary,
                        },
                    ]}>
                        <Image
                            source={item.icon}
                            style={[styles.categoryIcon,
                            { tintColor: isActive ? colors.primary : colors.black }]}
                        />
                    </View>
                    <Text style={[styles.categoryText,
                    { color: isActive ? colors.primary : colors.black }]}>
                        {item.name}
                    </Text>
                </TouchableOpacity>
            );
        })}
    </View>
);

// ─── SECTION HEADER ───────────────────
const SectionHeader = ({ title, subtitle, showViewAll = false, onViewAll }) => (
    <>
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionsubTitle}>{subtitle}</Text>
            {showViewAll && (
                <TouchableOpacity onPress={onViewAll} activeOpacity={0.8}>
                    <Text style={styles.viewAll}>View all</Text>
                </TouchableOpacity>
            )}
        </View>
    </>
);

const HostCard = () => (
    <View style={styles.hostCard}>

        <View style={{ flex: 1 }}>
            <Text style={styles.hostTitle}>Become a host</Text>
            <Text style={styles.hostSub}>
                Earn extra income and unlock new opportunities
            </Text>

            <TouchableOpacity>
                <Text style={styles.readMore}>Read More</Text>
            </TouchableOpacity>
        </View>

        {/* RIGHT IMAGE */}
        <Image source={Images.banner} style={styles.hostImage} />

    </View>
);

// ─── HOME SCREEN (UPDATED WITH SCROLLVIEW & STICKY SEARCH) ──────────────────────
// export default function HomeScreens() {
//     const [activeCategory, setActiveCategory] = useState(null);
//     const [isFilterVisible, setIsFilterVisible] = useState(false);

//     return (
//         <View style={{ flex: 1, backgroundColor: 'transparent' }}>
//             {/* Use a single ScrollView with stickyHeaderIndices */}
//             <ScrollView
//                 showsVerticalScrollIndicator={false}
//                 contentContainerStyle={{ paddingBottom: 130 }}
//                 stickyHeaderIndices={[1]}   // 👈 the search bar (second child) becomes sticky
//             >



//                 {/* CHILD 0: Everything above the search bar (scrolls away) */}
//                 <View>
//                      <HeaderSlider />

//                 </View>

//                 {/* CHILD 1: Search Bar – becomes sticky */}
//                 <View>
                 
//                 <SearchBar onPress={() => console.log('Open Search')} />

//                 </View>
//                  {/* CHILD 2 … : All property cards, footer, host card */}
                   
//                 <View>
//                     {/* Categories row */}
//                     <CategoryRow
//                         activeCategory={activeCategory}
//                         onSelect={setActiveCategory}
//                     />

//                     {/* Top Cities section */}
//                     <SectionHeader
//                         title="Top Cities"
//                         subtitle="More than 30K homes across 180 Saudi cities"
//                     />
//                     <FlatList
//                         data={CITIES}
//                         horizontal
//                         showsHorizontalScrollIndicator={false}
//                         keyExtractor={(item) => item.id}
//                         renderItem={({ item }) => <CityCard item={item} />}
//                         contentContainerStyle={{ paddingHorizontal: 15, gap: 10 }}
//                         style={styles.city}
//                         scrollEnabled={true}   // horizontal scrolling works fine
//                     />

//                     {/* Trending Properties header */}
//                     <SectionHeader
//                         title="Trending Properties"
//                         subtitle="50,000 properties in more than 150 cities"
//                         showViewAll
//                         onViewAll={() => console.log('View all trending')}
//                     />
                

               
               
//                 {PROPERTIES.map((item) => (
//                     <PropertyCard key={item.id} item={item} />
//                 ))}

//                 <TouchableOpacity style={styles.viewAllContainer} onPress={() => console.log('Navigate to MapScreen')}>
//                     <Text style={styles.viewAll}>View all</Text>
//                 </TouchableOpacity>

//                 <HostCard />
//                 </View>
//             </ScrollView>

//             <FilterModal
//                 visible={isFilterVisible}
//                 onClose={() => setIsFilterVisible(false)}
//             />
//         </View>
//     );
// }

export default function HomeScreens() {
   const [activeCategory, setActiveCategory] = useState(null);
   const [isFilterVisible, setIsFilterVisible] = useState(false);
 
   const scrollY = useRef(new Animated.Value(0)).current;

    // ── When scroll passes banner height → stick the search bar
    const opacity = scrollY.interpolate({
        inputRange: [BANNER_HEIGHT - 50, BANNER_HEIGHT],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    const translateY = scrollY.interpolate({
        inputRange: [0, BANNER_HEIGHT],
        outputRange: [-80, 0],
        extrapolate: 'clamp',
    });

    const ListHeader = useCallback(() => (
        <>
            {/* Banner */}
            <HeaderSlider />


            {/* NORMAL SEARCH */}
            <View>
                <SearchBar onPress={() => console.log('Open Search')} />
            </View>


            {/* Categories */}
            <CategoryRow
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
            />

            {/* Top Cities */}
            <SectionHeader
                title="Top Cities"
                subtitle="More than 30K homes across 180 Saudi cities"
            />

            <FlatList
                data={CITIES}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <CityCard item={item} />}
                contentContainerStyle={{ paddingHorizontal: 15, gap: 10 }}
                style={styles.city}
            />

            {/* Trending Properties */}
            <SectionHeader
                title="Trending Properties"
                subtitle="50,000 properties in more than 150 cities"
                showViewAll
                onViewAll={() => console.log('View all trending')}
            />
        </>
    ), [activeCategory]);

    return (
        <View style={{ flex: 1, backgroundColor: 'transparent' }}>
            {/* <StatusBar barStyle="dark-content" backgroundColor={colors.white} /> */}

            {/* 🔥 STICKY SEARCH */}
            <Animated.View
                style={[
                    styles.stickySearchWrapper,
                    {
                        opacity,
                        transform: [{ translateY }],
                    },
                ]}
            >
                <SearchBar onPress={() => console.log('Open Search')} />
            </Animated.View>

            {/* ── SCROLLABLE LIST ── */}
            <Animated.FlatList
                data={PROPERTIES}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <PropertyCard item={item} />}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 130 }}
                ListHeaderComponent={<ListHeader />}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
                    { useNativeDriver: true }
                )}
                scrollEventThrottle={16}
                ListFooterComponent={
                    <>
                        <TouchableOpacity style={styles.viewAllContainer} onPress={() => navigation.navigate('MapScreen')}>
                            <Text style={styles.viewAll}>View all</Text>
                        </TouchableOpacity>
                        <HostCard />
                    </>
                }

            />

            <FilterModal
                visible={isFilterVisible}
                onClose={() => setIsFilterVisible(false)}
            />
        </View>
    );
}