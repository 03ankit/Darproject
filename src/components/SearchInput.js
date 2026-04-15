import React, { useState } from "react";
import {
    TouchableOpacity,
    Image,
    View,
    Text,
    StyleSheet,
    Modal,
    FlatList,
    TextInput,
    ScrollView
} from "react-native";

import { Images } from "../constants/images";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";
import DatePicker from "../components/DatePicker";


const cities = [
    { name: "Riyadh", image: Images.riyadh },
    { name: "Jeddah", image: Images.jeddah },
    { name: "Madinah", image: Images.makkah },
    { name: "Sakaka", image: Images.banner },
];

const propertyTypes = [
    { name: "All", image: Images.D },
    { name: "Apartments, Studios, rooms, Villas", image: Images.farms },
    { name: "Chalets, Istrahas and Resorts", image: Images.trending },
    { name: "Camps", image: Images.historical },
    { name: "Farms", image: Images.farms },
];

const SearchInput = () => {
    const [visible, setVisible] = useState(false);
    const [step, setStep] = useState(1);
    const [selectedCity, setSelectedCity] = useState(null);
    const [selectedProperty, setSelectedProperty] = useState([]);

    const [data, setData] = useState({
        city: null,
        property: null,
        date: null,
        guests: null,
    });

    return (
        <>
            {/* 🔍 SEARCH BAR */}
            <TouchableOpacity
                style={styles.searchBar}
                onPress={() => setVisible(true)}
                activeOpacity={0.8}
            >
                <Image source={Images.search} style={styles.searchIcon} />
                <View style={{ flex: 1 }}>
                    <Text style={styles.searchTitle}>
                        {data.city || "Where to stay?"}
                    </Text>
                    <Text style={styles.searchSubtitle}>
                        {data.property || "Choose or search your destination"}
                    </Text>
                </View>
            </TouchableOpacity>

            {/* 🔥 MODAL */}
            <Modal visible={visible} animationType="fade" transparent>
                <View style={styles.overlay}>
                    <View style={styles.sheet}>

                        {/* STEP 1: DESTINATION */}
                        {step === 1 && (
                            <>
                                <Text style={styles.header}>Where to stay?</Text>
                                <Text style={styles.searchSubtitle}>
                                    Choose or search your destination
                                </Text>
                                <View style={styles.internalsearch}>
                                    <Image source={Images.search} style={styles.searchIcon} />
                                    <TextInput
                                        style={styles.searchInput}
                                        placeholder="Search for Destination"
                                        placeholderTextColor={colors.darkgray}
                                    >
                                        {data.city}
                                    </TextInput>
                                </View>
                                <View style={styles.all}>
                                    <Text style={styles.alltext}>All Destinations</Text>
                                </View>

                                <FlatList
                                    data={cities}
                                    keyExtractor={(item) => item.name}
                                    showsVerticalScrollIndicator={false}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            style={styles.row}
                                            onPress={() => {
                                                setSelectedCity(item.name);
                                                setData({ ...data, city: item.name });
                                                setStep(2);
                                            }}
                                        >
                                            <Image source={item.image} style={styles.cityImage} />
                                            <Text style={styles.itemText}>{item.name}</Text>
                                            {selectedCity === item.name && (
                                                <Text style={styles.tick}>✔</Text>
                                            )}
                                        </TouchableOpacity>
                                    )}
                                />
                            </>
                        )}

                        {/* STEP 2: PROPERTY */}
                        {step === 2 && (
                            <>
                                {/* ✅ Back + Title in same row */}
                                <View style={styles.headerRow}>
                                    <TouchableOpacity onPress={() => setStep(1)}>
                                        <Image source={Images.back} style={styles.back} />
                                    </TouchableOpacity>
                                    <Text style={styles.headerInline}>Choose property type</Text>
                                </View>


                                {/* ✅ City • Selected Property in subtitle */}
                                {data.city && (
                                    <View style={styles.selectedRow}>

                                        {/* FIXED CITY */}
                                        <Text style={styles.selectedCity}>
                                            {data.city} •
                                        </Text>

                                        {/* SCROLL ONLY PROPERTY */}
                                        <ScrollView
                                            horizontal
                                            showsHorizontalScrollIndicator={false}
                                            style={{ flex: 1 }}
                                            contentContainerStyle={{ paddingRight: 20 }}
                                        >
                                            <Text style={styles.selectedPropertyText}>
                                                {selectedProperty === "All"
                                                    ? propertyTypes
                                                        .filter(p => p.name !== "All")
                                                        .map(p => p.name)
                                                        .join(", ")
                                                    : selectedProperty || ""}
                                            </Text>
                                        </ScrollView>

                                    </View>
                                )}

                                <View style={styles.divider} />

                                <FlatList
                                    data={propertyTypes}
                                    keyExtractor={(item) => item.name}
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={{ paddingBottom: 90 }}
                                    renderItem={({ item }) => {
                                        const isActive =
                                            selectedProperty === item.name ||
                                            selectedProperty === "All";

                                        return (
                                            <TouchableOpacity
                                                style={styles.propertyRow}
                                                onPress={() => {
                                                    setSelectedProperty(item.name);
                                                    setData({ ...data, property: item.name });
                                                }}
                                            >
                                                {/* ICON CIRCLE — only this changes color */}
                                                <View
                                                    style={[
                                                        styles.iconCircle,
                                                        isActive && styles.activeIconCircle,
                                                    ]}
                                                >
                                                    <Image
                                                        source={item.image}
                                                        style={[
                                                            styles.icon,
                                                            isActive && styles.activeIcon,
                                                        ]}
                                                    />
                                                </View>

                                                {/* TEXT — always same color */}
                                                <Text style={styles.propertyText}>
                                                    {item.name}
                                                </Text>

                                                {/* TICK */}
                                                {isActive && (
                                                    <Text style={styles.tick}>✔</Text>
                                                )}
                                            </TouchableOpacity>
                                        );
                                    }}
                                />

                                {/* BOTTOM BAR */}
                                <View style={styles.bottomBar}>
                                    <TouchableOpacity
                                        style={styles.resetBtn}
                                        onPress={() => {
                                            setSelectedProperty(null);
                                            setData({ ...data, property: null });
                                        }}
                                    >
                                        <Text style={{ color: colors.primary, fontFamily: fonts.medium }}>
                                            Reset
                                        </Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={[
                                            styles.continueBtn,
                                            !selectedProperty && { backgroundColor: colors.background },
                                        ]}
                                        disabled={!selectedProperty}
                                        onPress={() => setStep(3)}
                                    >
                                        <Text style={{ color: colors.secondary, fontFamily: fonts.medium }}>
                                            Continue
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </>
                        )}

                        {/* STEP 3: DATE */}
                       {step === 3 && (
    <DatePicker
        data={data}
        setData={setData}
        onBack={() => setStep(2)}
        onContinue={() => setStep(4)}
        onClose={() => setVisible(false)}
    />
)}

                        {/* STEP 4: GUEST */}
                        {step === 4 && (
                            <>
                                <BackBtn onPress={() => setStep(3)} />
                                <Text style={styles.header}>Guests</Text>

                                <TouchableOpacity
                                    style={styles.bigBtn}
                                    onPress={() => {
                                        setVisible(false);
                                        setStep(1);
                                    }}
                                >
                                    <Text style={{ color: "#fff", fontFamily: fonts.medium }}>
                                        Search
                                    </Text>
                                </TouchableOpacity>
                            </>
                        )}

                        {/* CLOSE */}
                        <CloseBtn onPress={() => setVisible(false)} />
                    </View>
                </View>
            </Modal>
        </>
    );
};

export default SearchInput;

// 🔙 BACK BUTTON
const BackBtn = ({ onPress }) => (
    <TouchableOpacity style={styles.backBtn} onPress={onPress}>
        <Image source={Images.back} style={styles.back} />
    </TouchableOpacity>
);

// ❌ CLOSE BUTTON
const CloseBtn = ({ onPress }) => (
    <TouchableOpacity style={styles.closeBtn} onPress={onPress}>
        <Image source={Images.close} style={styles.closeIcon} />
    </TouchableOpacity>
);


// 🎨 STYLES
const styles = StyleSheet.create({

    // ── SEARCH BAR ──────────────────────────────────────
    searchBar: {
        height: 55,
        width: "90%",
        alignSelf: "center",
        flexDirection: "row",
        alignItems: "center",
        marginTop: 30,
        borderRadius: 40,
        backgroundColor: colors.secondary,
        paddingHorizontal: 10,
    },
    searchIcon: {
        width: 24,
        height: 24,
        marginRight: 10,
        tintColor: colors.black,
    },
    searchTitle: {
        fontSize: 15,
        fontFamily: fonts.bold,
    },
    searchSubtitle: {
        fontSize: 12,
        color: colors.darkgray,
        fontFamily: fonts.regular,
    },

    // ── MODAL ────────────────────────────────────────────
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "flex-end",
    },
    sheet: {
        height: "100%",
        maxHeight: "90%",
        flexShrink: 1,
        backgroundColor: colors.secondary,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        padding: 20,
    },

    // ── HEADER ───────────────────────────────────────────
    header: {
        fontSize: 22,
        fontFamily: fonts.bold,
        paddingRight: 40,
    },
    // ── HEADER ROW (step 2) ──────────────────────────────
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    headerInline: {
        fontSize: 20,
        fontFamily: fonts.bold,
        flex: 1,                  // ✅ takes remaining space, wraps if needed
        paddingRight: 40,         // ✅ avoid overlap with close button
    },
    selectedCity: {
        fontSize: 13,
        color: colors.darkgray,
        fontFamily: fonts.regular,
        marginTop: 4,
        marginBottom: 8,
        flexShrink: 1,
        marginLeft: 0
    },
    divider: {
        height: 1,
        backgroundColor: colors.gray,
        marginVertical: 5,
    },

    // ── STEP 1 ───────────────────────────────────────────
    internalsearch: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 20,
        borderRadius: 40,
        backgroundColor: colors.secondary,
        paddingHorizontal: 12,
        height: 55,
        width: "100%",
        alignSelf: "center",
        borderWidth: 1,
        borderColor: colors.black,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        fontFamily: fonts.regular,
        color: colors.black,
    },
    all: {
        marginTop: 20,
    },
    alltext: {
        fontSize: 20,
        fontFamily: fonts.bold,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        marginTop: 15,
    },
    cityImage: {
        width: 50,
        height: 50,
        resizeMode: "cover",
        borderRadius: 30,
        marginRight: 12,
    },
    itemText: {
        fontSize: 17,
        fontFamily: fonts.regular,
    },

    // ── STEP 2 ───────────────────────────────────────────

    selectedRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
        marginBottom: 8,
        marginLeft: 40,
    },

    selectedCity: {
        fontSize: 13,
        color: colors.darkgray,
        fontFamily: fonts.regular,
    },

    selectedPropertyText: {
        fontSize: 13,
        color: colors.darkgray,
        fontFamily: fonts.regular,
    },
    propertyRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 6,
        marginTop: 10,
        borderRadius: 12,
    },
    iconCircle: {
        width: 55,
        height: 55,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: "#ccc",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },
    activeIconCircle: {
        borderColor: colors.primary,
        backgroundColor: colors.primary,   // ✅ full orange fill like screenshot
    },
    icon: {
        width: 28,
        height: 28,
        resizeMode: "contain",
        tintColor: colors.black,
    },
    activeIcon: {
        tintColor: colors.secondary,       // ✅ white icon on orange circle
    },
    propertyText: {
        fontSize: 15,
        fontFamily: fonts.regular,
        color: "#333",
        flex: 1,
        flexWrap: "wrap",
    },
    tick: {
        fontSize: 18,
        color: colors.primary,
        marginLeft: 8,
    },

    // ── BOTTOM BAR ───────────────────────────────────────
    bottomBar: {
        // position: "absolute",
        // bottom: 20,
        // left: 20,
        // right: 20,
        height:50,
        width:"100%",
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: colors.secondary,  // ✅ hides list scrolling behind
        paddingTop: 10,
        //marginHorizontal: 20,
        paddingHorizontal: 10,
    },
    resetBtn: {
        height: 50,
        width: 130,
        borderWidth: 1,
        borderColor: colors.primary,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 30,
    },
    continueBtn: {
        backgroundColor: colors.primary,
        height: 50,
        width: 130,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 30,
    },

    // ── SHARED ───────────────────────────────────────────
    bigBtn: {
        marginTop: 20,
        backgroundColor: colors.primary,
        padding: 15,
        borderRadius: 30,
        alignItems: "center",
    },
    backBtn: {
        position: "absolute",
        top: 20,
        left: 10,
        zIndex: 10,
    },
    back: {
        height: 25,
        width: 25,
        resizeMode: "contain",
    },
    closeBtn: {
        position: "absolute",
        top: 10,
        right: 20,
        backgroundColor: colors.primary,
        padding: 10,
        borderRadius: 20,
        zIndex: 10,
    },
    closeIcon: {
        height: 20,
        width: 20,
        resizeMode: "contain",
        tintColor: colors.secondary,
    },
});