import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Rect } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const categories = [
  { id: 'sports', name: 'Sports', icon: 'basketball', iconType: 'ion' },
  { id: 'music', name: 'Music', icon: 'musical-notes', iconType: 'ion' },
  { id: 'art', name: 'Art', icon: 'color-palette', iconType: 'ion' },
  { id: 'food', name: 'Food', icon: 'restaurant', iconType: 'ion' },
  { id: 'party', name: 'Party', icon: 'fast-food', iconType: 'ion' },
];

const timeOptions = [
  { id: 'today', label: 'Today' },
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'this_week', label: 'This week' },
];

// Histogram bar heights for the price distribution chart
const histogramBars = [
  8, 12, 16, 22, 28, 35, 42, 38, 30, 24, 20, 26, 34, 40, 36, 28, 22, 18, 14, 10,
];

export default function FilterModal({ onApply, onReset, onClose }) {
  const [selectedCategory, setSelectedCategory] = useState('art');
  const [selectedTime, setSelectedTime] = useState('tomorrow');
  const [priceRange, setPriceRange] = useState({ min: 20, max: 120 });
  const [selectedLocation, setSelectedLocation] = useState('New Yourk, USA');

  const handleReset = () => {
    setSelectedCategory('art');
    setSelectedTime('tomorrow');
    setPriceRange({ min: 20, max: 120 });
    if (onReset) onReset();
  };

  const handleApply = () => {
    if (onApply) {
      onApply({
        category: selectedCategory,
        time: selectedTime,
        priceRange,
        location: selectedLocation,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        {/* Top Handle Bar */}
        <View style={styles.handleBarWrap}>
          <View style={styles.handleBar} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Title */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>Filter</Text>
            {onClose && (
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Feather name="x" size={22} color="#747688" />
              </TouchableOpacity>
            )}
          </View>

          {/* 1. Category Circular Buttons Row */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((cat, idx) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={`${cat.id}-${idx}`}
                  style={styles.categoryItem}
                  onPress={() => setSelectedCategory(cat.id)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.categoryCircle,
                      isSelected && styles.categoryCircleActive,
                    ]}
                  >
                    <Ionicons
                      name={cat.icon}
                      size={22}
                      color={isSelected ? '#FFFFFF' : '#747688'}
                    />
                  </View>
                  <Text
                    style={[
                      styles.categoryName,
                      isSelected && styles.categoryNameActive,
                    ]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* 2. Time & Date Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Time & Date</Text>

            {/* Chips row */}
            <View style={styles.timeChipsRow}>
              {timeOptions.map((opt) => {
                const isSelected = selectedTime === opt.id;
                return (
                  <TouchableOpacity
                    key={opt.id}
                    style={[
                      styles.timeChip,
                      isSelected && styles.timeChipActive,
                    ]}
                    onPress={() => setSelectedTime(opt.id)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.timeChipText,
                        isSelected && styles.timeChipTextActive,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Choose from calender picker button */}
            <TouchableOpacity style={styles.calendarPickerBtn} activeOpacity={0.8}>
              <View style={styles.calendarPickerLeft}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color="#5669FF"
                  style={{ marginRight: 12 }}
                />
                <Text style={styles.calendarPickerText}>Choose from calender</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#747688" />
            </TouchableOpacity>
          </View>

          {/* 3. Location Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <TouchableOpacity style={styles.locationCard} activeOpacity={0.8}>
              <View style={styles.locationLeft}>
                <View style={styles.locationIconBox}>
                  <Feather name="map-pin" size={18} color="#5669FF" />
                </View>
                <Text style={styles.locationText}>{selectedLocation}</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#747688" />
            </TouchableOpacity>
          </View>

          {/* 4. Select Price Range Section */}
          <View style={styles.section}>
            <View style={styles.priceHeaderRow}>
              <Text style={styles.sectionTitle}>Select price range</Text>
              <Text style={styles.priceRangeValue}>
                ${priceRange.min}-${priceRange.max}
              </Text>
            </View>

            {/* Histogram Graphic Chart */}
            <View style={styles.histogramContainer}>
              <Svg width={SCREEN_WIDTH - 64} height={50} viewBox={`0 0 ${SCREEN_WIDTH - 64} 50`}>
                {histogramBars.map((h, i) => {
                  const barWidth = 9;
                  const gap = 4;
                  const x = i * (barWidth + gap) + 8;
                  const inSelectedRange = i >= 3 && i <= 16;
                  return (
                    <Rect
                      key={i}
                      x={x}
                      y={48 - h}
                      width={barWidth}
                      height={h}
                      rx={3}
                      fill={inSelectedRange ? '#E2E6FF' : '#F1F3F7'}
                    />
                  );
                })}
              </Svg>

              {/* Slider Track and Handles */}
              <View style={styles.sliderTrackContainer}>
                <View style={styles.sliderBaseLine} />
                <View style={styles.sliderActiveLine} />

                {/* Left Thumb Handle */}
                <TouchableOpacity style={[styles.sliderThumb, styles.sliderThumbLeft]} activeOpacity={0.9}>
                  <Feather name="chevrons-left" size={12} color="#5669FF" />
                </TouchableOpacity>

                {/* Right Thumb Handle */}
                <TouchableOpacity style={[styles.sliderThumb, styles.sliderThumbRight]} activeOpacity={0.9}>
                  <Feather name="chevrons-right" size={12} color="#5669FF" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* 5. Bottom Action Buttons */}
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={handleReset}
              activeOpacity={0.8}
            >
              <Text style={styles.resetBtnText}>RESET</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.applyBtn}
              onPress={handleApply}
              activeOpacity={0.85}
            >
              <Text style={styles.applyBtnText}>APPLY</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  handleBarWrap: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  handleBar: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    letterSpacing: -0.3,
  },
  closeBtn: {
    padding: 4,
  },
  categoriesScroll: {
    gap: 16,
    paddingBottom: 22,
  },
  categoryItem: {
    alignItems: 'center',
    gap: 8,
  },
  categoryCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEFF4',
  },
  categoryCircleActive: {
    backgroundColor: '#5669FF',
    borderColor: '#5669FF',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#747688',
  },
  categoryNameActive: {
    color: '#120D26',
    fontWeight: '700',
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 12,
  },
  timeChipsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  timeChip: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E9F0',
    alignItems: 'center',
  },
  timeChipActive: {
    backgroundColor: '#5669FF',
    borderColor: '#5669FF',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  timeChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#747688',
  },
  timeChipTextActive: {
    color: '#FFFFFF',
  },
  calendarPickerBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E9F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },
  calendarPickerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarPickerText: {
    fontSize: 14,
    color: '#747688',
    fontWeight: '500',
  },
  locationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E9F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  locationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EEF0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#120D26',
  },
  priceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  priceRangeValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#5669FF',
  },
  histogramContainer: {
    marginTop: 6,
    alignItems: 'center',
  },
  sliderTrackContainer: {
    width: '100%',
    height: 24,
    justifyContent: 'center',
    marginTop: 6,
    position: 'relative',
  },
  sliderBaseLine: {
    position: 'absolute',
    left: 10,
    right: 10,
    height: 3,
    backgroundColor: '#E2E6FF',
    borderRadius: 2,
  },
  sliderActiveLine: {
    position: 'absolute',
    left: '20%',
    right: '25%',
    height: 3,
    backgroundColor: '#5669FF',
    borderRadius: 2,
  },
  sliderThumb: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  sliderThumbLeft: {
    left: '18%',
  },
  sliderThumbRight: {
    right: '22%',
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 10,
  },
  resetBtn: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E9F0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    letterSpacing: 0.5,
  },
  applyBtn: {
    flex: 1.4,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  applyBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});
