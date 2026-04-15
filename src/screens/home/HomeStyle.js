// ─── STYLES ───────────────────────────

import { StyleSheet, Dimensions } from "react-native";
import { colors } from "../../constants/colors";
import { fonts } from "../../constants/fonts";


const { width } = Dimensions.get('window');

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "transparent",
    },
    searchContainerWrapper: {
        position: 'absolute',
        top: 40, // 🔥 adjust based on status bar
        left: 0,
        right: 0,
        zIndex: 10,
        alignItems: 'center',
    },

    stickySearchWrapper: {
        position: 'absolute',
        top: 10,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: colors.white,
        elevation: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
    },


    filterBtn: {
        width: 35,
        height: 35,
        borderRadius: 35,
        borderWidth: 1,
        borderColor: colors.gray,
        justifyContent: 'center',
        alignItems: 'center',
    },

    filterIcon: {
        width: 20,
        height: 20,
        tintColor: colors.black,
    },

    // Banner slider styles
    bannerImage: {
        width: width,
        height: 230,
        resizeMode: 'cover',
    },

    dotsContainer: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 10,
        alignSelf: 'center',
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.secondary,
        margin: 4,
        opacity: 0.4,
    },

    activeDot: {
        opacity: 1,
    },

    categoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 15,
        marginHorizontal: 15,
    },

    categoryWrapper: {
        alignItems: 'center',
    },

    categoryItem: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    categoryIcon: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
    },

    categoryText: {
        fontSize: 12,
        marginTop: 6,
    },

    sectionHeader: {

        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 19,

    },

    sectionTrending: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginTop: 10,
    },

    sectionTitle: {
        fontSize: 20,
        fontFamily: fonts.regular,
    },

    sectionsubTitle: {
        fontSize: 14,
        fontFamily: fonts.regular,
        marginBottom: 12,
    },

    viewAllContainer: {
        height: "3%",
        width: "90%",
        marginHorizontal: 20,
        marginVertical: 15,
        marginTop: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },

    viewAll: {
        fontSize: 15,
        fontFamily: fonts.bold,
        color: colors.primary,
    },

    city: {
        marginVertical: 10,
    },

    cityCard: {
        width: 180,
        height: 240,
        borderRadius: 15,
        overflow: 'hidden',
    },

    cityImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },

    cityGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60%',
    },

    cityTextContainer: {
        position: 'absolute',
        bottom: 10,
        left: 10,
    },

    cityName: {
        color: colors.secondary,
        fontSize: 14,
        fontFamily: fonts.bold,
    },

    cityCount: {
        color: colors.secondary,
        fontSize: 11,
    },

     hostCard: {
        flexDirection: 'row',
        backgroundColor: colors.primary,
        margin: 20,
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
    },

    hostTitle: {
        color: colors.secondary,
        fontSize: 20,
        fontWeight: 'bold',
    },

    hostSub: {
        color: colors.secondary,
        marginTop: 5,
        fontSize: 13,
    },

    readMore: {
        color: colors.secondary,
        marginTop: 10,
        fontWeight: 'bold',
    },

    hostImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },
 
});
export default styles;