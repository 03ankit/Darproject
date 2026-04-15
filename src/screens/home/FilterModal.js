import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Switch,
  TextInput,
  PanResponder,
  Platform,
} from 'react-native';

import { colors } from '../../constants/colors';
import{SafeAreaView} from 'react-native-safe-area-context';

// ─── replace with your actual constants ─────────────────────────────────────
// const colors = { primary: '#E8472A' };
// ────────────────────────────────────────────────────────────────────────────

const PRICE_MIN_BOUND = 100;
const PRICE_MAX_BOUND = 50000;
const THUMB_SIZE      = 24;

const PLACE_TYPES    = ['Any type', 'Room', 'Entire home'];
const COUNT_OPTIONS  = ['Any', '1', '2', '3', '4', '5'];
const AMENITIES      = ['Wifi', 'Kitchen', 'Washing machine'];
const PROPERTY_TYPES = [
  { label: 'House',       icon: '⌂' },
  { label: 'Flat',        icon: '▦' },
  { label: 'Guest house', icon: '⌂' },
  { label: 'Hotel',       icon: '▦' },
];

/* ─── helpers ─────────────────────────────────────────────────────────────── */
const clamp = (val, lo, hi) => Math.min(Math.max(val, lo), hi);

/* ─── Chip ────────────────────────────────────────────────────────────────── */
const Chip = ({ label, active, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.chip, active && styles.chipActive]}
    activeOpacity={0.75}
  >
    <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
  </TouchableOpacity>
);

/* ─── CheckRow ────────────────────────────────────────────────────────────── */
const CheckRow = ({ label, checked, onToggle }) => (
  <TouchableOpacity style={styles.checkRow} onPress={onToggle} activeOpacity={0.7}>
    <Text style={styles.checkLabel}>{label}</Text>
    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
      {checked && <Text style={styles.checkmark}>✓</Text>}
    </View>
  </TouchableOpacity>
);

/* ─── PropertyTile ────────────────────────────────────────────────────────── */
const PropertyTile = ({ label, icon, active, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.propTile, active && styles.propTileActive]}
    activeOpacity={0.75}
  >
    <Text style={styles.propIcon}>{icon}</Text>
    <Text style={[styles.propLabel, active && styles.propLabelActive]}>{label}</Text>
  </TouchableOpacity>
);

/* ─── Divider ─────────────────────────────────────────────────────────────── */
const Divider = () => <View style={styles.divider} />;

/* ══════════════════════════════════════════════════════════════════════════ */
/*  Dual-thumb Range Slider (pure PanResponder, no external lib)              */
/* ══════════════════════════════════════════════════════════════════════════ */
const RangeSlider = ({ min, max, onMinChange, onMaxChange }) => {
  const trackWidth = useRef(0);

  // Working ratios stored in refs so PanResponder callbacks always see latest value
  const minRatioRef = useRef((min - PRICE_MIN_BOUND) / (PRICE_MAX_BOUND - PRICE_MIN_BOUND));
  const maxRatioRef = useRef((max - PRICE_MIN_BOUND) / (PRICE_MAX_BOUND - PRICE_MIN_BOUND));

  // Sync refs whenever parent state changes (e.g. clearAll, TextInput commit)
  minRatioRef.current = (min - PRICE_MIN_BOUND) / (PRICE_MAX_BOUND - PRICE_MIN_BOUND);
  maxRatioRef.current = (max - PRICE_MIN_BOUND) / (PRICE_MAX_BOUND - PRICE_MIN_BOUND);

  const ratioToPrice = (r) =>
    Math.round(PRICE_MIN_BOUND + r * (PRICE_MAX_BOUND - PRICE_MIN_BOUND));

  /* min thumb */
  const minPanRef = useRef(null);
  if (!minPanRef.current) {
    let startRatio = 0;
    minPanRef.current = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder:  () => true,
      onPanResponderGrant: () => { startRatio = minRatioRef.current; },
      onPanResponderMove: (_, gs) => {
        if (!trackWidth.current) return;
        const newRatio = clamp(
          startRatio + gs.dx / trackWidth.current,
          0,
          maxRatioRef.current - 0.01,
        );
        minRatioRef.current = newRatio;
        onMinChange(ratioToPrice(newRatio));
      },
    });
  }

  /* max thumb */
  const maxPanRef = useRef(null);
  if (!maxPanRef.current) {
    let startRatio = 1;
    maxPanRef.current = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder:  () => true,
      onPanResponderGrant: () => { startRatio = maxRatioRef.current; },
      onPanResponderMove: (_, gs) => {
        if (!trackWidth.current) return;
        const newRatio = clamp(
          startRatio + gs.dx / trackWidth.current,
          minRatioRef.current + 0.01,
          1,
        );
        maxRatioRef.current = newRatio;
        onMaxChange(ratioToPrice(newRatio));
      },
    });
  }

  const minPct = `${(minRatioRef.current * 100).toFixed(2)}%`;
  const maxPct = `${(maxRatioRef.current * 100).toFixed(2)}%`;
  const rightPct = `${((1 - maxRatioRef.current) * 100).toFixed(2)}%`;

  return (
    <View
      style={styles.sliderContainer}
      onLayout={(e) => { trackWidth.current = e.nativeEvent.layout.width; }}
    >
      {/* grey base track */}
      <View style={styles.sliderTrack} />

      {/* red active fill */}
      <View style={[styles.sliderFill, { left: minPct, right: rightPct }]} />

      {/* min thumb */}
      <View
        {...minPanRef.current.panHandlers}
        style={[styles.thumb, { left: minPct, marginLeft: -(THUMB_SIZE / 2) }]}
      />

      {/* max thumb */}
      <View
        {...maxPanRef.current.panHandlers}
        style={[styles.thumb, { left: maxPct, marginLeft: -(THUMB_SIZE / 2) }]}
      />
    </View>
  );
};

/* ══════════════════════════════════════════════════════════════════════════ */
/*  Main FilterModal                                                          */
/* ══════════════════════════════════════════════════════════════════════════ */
const FilterModal = ({ visible, onClose }) => {

  /* ── price ── */
  const [priceMin, setPriceMin] = useState(100);
  const [priceMax, setPriceMax] = useState(25000);
  const [minInput, setMinInput] = useState('100');
  const [maxInput, setMaxInput] = useState('25000');

  const handleSliderMin = useCallback((val) => {
    setPriceMin(val);
    setMinInput(String(val));
  }, []);

  const handleSliderMax = useCallback((val) => {
    setPriceMax(val);
    setMaxInput(String(val));
  }, []);

  const commitMin = () => {
    const n = parseInt(minInput.replace(/\D/g, ''), 10);
    if (!isNaN(n)) {
      const v = clamp(n, PRICE_MIN_BOUND, priceMax - 1);
      setPriceMin(v);
      setMinInput(String(v));
    } else {
      setMinInput(String(priceMin));
    }
  };

  const commitMax = () => {
    const n = parseInt(maxInput.replace(/\D/g, ''), 10);
    if (!isNaN(n)) {
      const v = clamp(n, priceMin + 1, PRICE_MAX_BOUND);
      setPriceMax(v);
      setMaxInput(String(v));
    } else {
      setMaxInput(String(priceMax));
    }
  };

  /* ── other filters ── */
  const [placeType,     setPlaceType]     = useState('Any type');
  const [bedrooms,      setBedrooms]      = useState('Any');
  const [beds,          setBeds]          = useState('Any');
  const [bathrooms,     setBathrooms]     = useState('Any');
  const [amenities,     setAmenities]     = useState([]);
  const [showMoreAmen,  setShowMoreAmen]  = useState(false);
  const [instantBook,   setInstantBook]   = useState(false);
  const [selfCheckin,   setSelfCheckin]   = useState(false);
  const [propertyTypes, setPropertyTypes] = useState([]);

  const toggleAmenity  = (a) => setAmenities(p => p.includes(a) ? p.filter(x => x !== a) : [...p, a]);
  const togglePropType = (p) => setPropertyTypes(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);

  const clearAll = () => {
    setPlaceType('Any type');
    setPriceMin(100);  setMinInput('100');
    setPriceMax(25000); setMaxInput('25000');
    setBedrooms('Any'); setBeds('Any'); setBathrooms('Any');
    setAmenities([]); setInstantBook(false);
    setSelfCheckin(false); setPropertyTypes([]);
  };

  const CounterSection = ({ label, value, onChange }) => (
    <>
      <Text style={styles.subsectionLabel}>{label}</Text>
      <View style={styles.row}>
        {COUNT_OPTIONS.map(opt => (
          <Chip key={opt} label={opt} active={value === opt} onPress={() => onChange(opt)} />
        ))}
      </View>
    </>
  );

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Filters</Text>
            <TouchableOpacity onPress={onClose} hitSlop={{ top:10, bottom:10, left:10, right:10 }}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* SCROLL */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >

            {/* TYPE OF PLACE */}
            <Text style={styles.sectionTitle}>Type of place</Text>
            <Text style={styles.sectionSub}>Search rooms, entire homes any type of place</Text>
            <View style={[styles.row, { marginTop: 12 }]}>
              {PLACE_TYPES.map(t => (
                <Chip key={t} label={t} active={placeType === t} onPress={() => setPlaceType(t)} />
              ))}
            </View>

            <Divider />

            {/* PRICE RANGE */}
            <Text style={styles.sectionTitle}>Price range</Text>
            <Text style={styles.sectionSub}>Nightly prices before fees and taxes</Text>

            <RangeSlider
              min={priceMin}
              max={priceMax}
              onMinChange={handleSliderMin}
              onMaxChange={handleSliderMax}
            />

            <View style={styles.priceRow}>
              {/* Min box */}
              <View style={styles.priceBox}>
                <Text style={styles.priceLabel}>Minimum</Text>
                <View style={styles.priceInputRow}>
                  <TextInput
                    style={styles.priceInput}
                    value={minInput}
                    onChangeText={setMinInput}
                    onBlur={commitMin}
                    onSubmitEditing={commitMin}
                    keyboardType="number-pad"
                    returnKeyType="done"
                    selectTextOnFocus
                  />
                  <Text style={styles.priceCurrency}>SAR</Text>
                </View>
              </View>

              <Text style={styles.priceDash}>–</Text>

              {/* Max box */}
              <View style={styles.priceBox}>
                <Text style={styles.priceLabel}>Maximum</Text>
                <View style={styles.priceInputRow}>
                  <TextInput
                    style={styles.priceInput}
                    value={maxInput}
                    onChangeText={setMaxInput}
                    onBlur={commitMax}
                    onSubmitEditing={commitMax}
                    keyboardType="number-pad"
                    returnKeyType="done"
                    selectTextOnFocus
                  />
                  <Text style={styles.priceCurrency}>SAR</Text>
                </View>
              </View>
            </View>

            <Divider />

            {/* ROOMS AND BEDS */}
            <Text style={styles.sectionTitle}>Rooms and beds</Text>
            <CounterSection label="Bedrooms"  value={bedrooms}  onChange={setBedrooms}  />
            <View style={{ height: 14 }} />
            <CounterSection label="Beds"       value={beds}      onChange={setBeds}      />
            <View style={{ height: 14 }} />
            <CounterSection label="Bathrooms"  value={bathrooms} onChange={setBathrooms} />

            <Divider />

            {/* AMENITIES */}
            <Text style={styles.sectionTitle}>Amenities</Text>
            {AMENITIES.map(a => (
              <CheckRow key={a} label={a} checked={amenities.includes(a)} onToggle={() => toggleAmenity(a)} />
            ))}
            <TouchableOpacity style={styles.showMoreBtn} onPress={() => setShowMoreAmen(p => !p)} activeOpacity={0.7}>
              <Text style={styles.showMoreText}>{showMoreAmen ? 'Show less ▲' : 'Show more ▼'}</Text>
            </TouchableOpacity>

            <Divider />

            {/* BOOKING OPTIONS */}
            <Text style={styles.sectionTitle}>Booking options</Text>
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={styles.toggleLabel}>Instant Book</Text>
                <Text style={styles.toggleSub}>Book without waiting for the host to respond</Text>
              </View>
              <Switch
                value={instantBook} onValueChange={setInstantBook}
                trackColor={{ false: '#D9D9D9', true: colors.primary }}
                thumbColor="#fff" ios_backgroundColor="#D9D9D9"
              />
            </View>
            <View style={styles.toggleRow}>
              <View style={styles.toggleInfo}>
                <Text style={styles.toggleLabel}>Self check-in</Text>
                <Text style={styles.toggleSub}>Easy access to the property once you arrive</Text>
              </View>
              <Switch
                value={selfCheckin} onValueChange={setSelfCheckin}
                trackColor={{ false: '#D9D9D9', true: colors.primary }}
                thumbColor="#fff" ios_backgroundColor="#D9D9D9"
              />
            </View>

            <Divider />

            {/* PROPERTY TYPE */}
            <Text style={styles.sectionTitle}>Property type</Text>
            <View style={styles.propGrid}>
              {PROPERTY_TYPES.map(({ label, icon }) => (
                <PropertyTile key={label} label={label} icon={icon}
                  active={propertyTypes.includes(label)}
                  onPress={() => togglePropType(label)}
                />
              ))}
            </View>

            <View style={{ height: 16 }} />
          </ScrollView>

          {/* FOOTER */}
          <SafeAreaView edges={['bottom']}>
          <View style={styles.footer}>
            <TouchableOpacity onPress={clearAll} activeOpacity={0.7}>
              <Text style={styles.clearText}>Clear all</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyBtn} activeOpacity={0.85} onPress={onClose}>
              <Text style={styles.applyText}>Show 1000+ places</Text>
            </TouchableOpacity>
          </View>
          </SafeAreaView>

        </View>
      </View>
    </Modal>
  );
};

export default FilterModal;

/* ══════════════════════════════════════════════════════════════════════════ */

const styles = StyleSheet.create({
  overlay: { flex:1, backgroundColor:'rgba(0,0,0,0.45)', justifyContent:'flex-end' },
  container: { backgroundColor:'#fff', borderTopLeftRadius:24, borderTopRightRadius:24, maxHeight:'92%' },

  header: {
    flexDirection:'row', justifyContent:'space-between', alignItems:'center',
    paddingHorizontal:20, paddingTop:20, paddingBottom:16,
    borderBottomWidth:1, borderBottomColor:'#EFEFEF',
  },
  title:     { fontSize:18, fontWeight:'700', color:'#111', letterSpacing:0.2 },
  closeIcon: { fontSize:16, color:'#111', fontWeight:'600' },

  scrollContent: { paddingHorizontal:20, paddingTop:20 },

  sectionTitle:    { fontSize:16, fontWeight:'700', color:'#111', marginBottom:4 },
  sectionSub:      { fontSize:13, color:'#666', marginBottom:2 },
  subsectionLabel: { fontSize:14, fontWeight:'500', color:'#222', marginBottom:8 },

  row: { flexDirection:'row', flexWrap:'wrap', gap:8 },
  chip: {
    paddingHorizontal:16, paddingVertical:9,
    borderRadius:30, borderWidth:1, borderColor:'#D0D0D0', backgroundColor:'#fff',
  },
  chipActive:     { backgroundColor:colors.primary, borderColor:colors.primary },
  chipText:       { fontSize:14, color:'#222', fontWeight:'500' },
  chipTextActive: { color:'#fff', fontWeight:'600' },

  divider: { height:1, backgroundColor:'#EFEFEF', marginVertical:22 },

  /* ── slider ── */
  sliderContainer: {
    height: THUMB_SIZE,
    marginTop: 20,
    marginBottom: 6,
    marginHorizontal: THUMB_SIZE / 2,  // leave room for thumb overhang
    position: 'relative',
    justifyContent: 'center',
  },
  sliderTrack: {
    position:'absolute', left:0, right:0,
    height:4, backgroundColor:'#E0E0E0', borderRadius:2,
  },
  sliderFill: {
    position:'absolute', height:4,
    backgroundColor:colors.primary, borderRadius:2,
  },
  thumb: {
    position:'absolute',
    width:THUMB_SIZE, height:THUMB_SIZE,
    borderRadius:THUMB_SIZE / 2,
    backgroundColor:'#fff',
    borderWidth:1.5, borderColor:'#BDBDBD',
    ...Platform.select({
      ios:     { shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.2, shadowRadius:4 },
      android: { elevation:4 },
    }),
  },

  /* price boxes */
  priceRow: { flexDirection:'row', alignItems:'center', gap:10, marginTop:12 },
  priceBox: {
    flex:1, borderWidth:1, borderColor:'#D0D0D0',
    borderRadius:10, paddingHorizontal:14, paddingVertical:10,
  },
  priceLabel:    { fontSize:11, color:'#888', marginBottom:4 },
  priceInputRow: { flexDirection:'row', alignItems:'center' },
  priceInput: {
    fontSize:15, fontWeight:'600', color:'#111',
    padding:0, margin:0, flex:1,
    ...Platform.select({ android:{ includeFontPadding:false } }),
  },
  priceCurrency: { fontSize:14, fontWeight:'500', color:'#555', marginLeft:3 },
  priceDash:     { fontSize:18, color:'#999' },

  /* checkboxes */
  checkRow: {
    flexDirection:'row', justifyContent:'space-between', alignItems:'center',
    paddingVertical:14, borderBottomWidth:1, borderBottomColor:'#F5F5F5',
  },
  checkLabel:      { fontSize:15, color:'#111' },
  checkbox: {
    width:22, height:22, borderRadius:4,
    borderWidth:1.5, borderColor:'#BDBDBD', backgroundColor:'#fff',
    alignItems:'center', justifyContent:'center',
  },
  checkboxChecked: { backgroundColor:'#111', borderColor:'#111' },
  checkmark:       { color:'#fff', fontSize:13, fontWeight:'700' },

  showMoreBtn:  { marginTop:14 },
  showMoreText: { fontSize:14, fontWeight:'600', color:'#111' },

  toggleRow: {
    flexDirection:'row', justifyContent:'space-between', alignItems:'center',
    paddingVertical:14, borderBottomWidth:1, borderBottomColor:'#F5F5F5',
  },
  toggleInfo:  { flex:1, marginRight:12 },
  toggleLabel: { fontSize:15, fontWeight:'500', color:'#111', marginBottom:3 },
  toggleSub:   { fontSize:12, color:'#888', lineHeight:17 },

  propGrid: { flexDirection:'row', flexWrap:'wrap', gap:12, marginTop:12 },
  propTile: {
    width:'47%', flexDirection:'row', alignItems:'center', gap:10,
    borderWidth:1.5, borderColor:'#D0D0D0', borderRadius:12,
    paddingHorizontal:14, paddingVertical:14, backgroundColor:'#fff',
  },
  propTileActive:  { borderColor:'#111', backgroundColor:'#F7F7F7' },
  propIcon:        { fontSize:20, color:'#333' },
  propLabel:       { fontSize:14, fontWeight:'500', color:'#222' },
  propLabelActive: { fontWeight:'700', color:'#111' },

  footer: {
    flexDirection:'row', justifyContent:'space-between', alignItems:'center',
    paddingHorizontal:20,
  },
  clearText: { fontSize:14, fontWeight:'700', color:colors.primary, textDecorationLine:'underline' },
  applyBtn:  { backgroundColor:'#111', paddingHorizontal:22, paddingVertical:14, borderRadius:30 },
  applyText: { color:'#fff', fontSize:14, fontWeight:'700', letterSpacing:0.2 },
});