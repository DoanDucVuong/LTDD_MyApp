import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import EmptyEventsIllustration from '../components/EmptyEventsIllustration';
import {
  MothersDayThumb,
  JazzGuitarThumb,
  LeadershipThumb,
  KidsThumb,
  SneakersThumb,
  GalaMusicThumb,
} from '../components/EventThumbnails';

const allEventsList = [
  {
    id: '1',
    date: 'Wed, Apr 28 • 5:30 PM',
    title: "Jo Malone London's Mother's Day Presents",
    location: 'Radius Gallery - Santa Cruz, CA',
    type: 'mothersday',
  },
  {
    id: '2',
    date: 'Sat, May 1 • 2:00 PM',
    title: 'A Virtual Evening of Smooth Jazz',
    location: 'Lot 13 - Oakland, CA',
    type: 'jazz',
  },
  {
    id: '3',
    date: 'Sat, Apr 24 • 1:30 PM',
    title: "Women's Leadership Conference 2021",
    location: '53 Bush St - San Francisco, CA',
    type: 'leadership',
  },
  {
    id: '4',
    date: 'Fri, Apr 23 • 6:00 PM',
    title: 'International Kids Safe Parents Night Out',
    location: 'Lot 13 - Oakland, CA',
    type: 'kids',
  },
  {
    id: '5',
    date: 'Mon, Jun 21 • 10:00 PM',
    title: 'Collectivity Plays the Music of Jimi',
    location: 'Longboard Margarita Bar',
    type: 'sneakers',
  },
  {
    id: '6',
    date: 'Sun, Apr 25 • 10:15 AM',
    title: 'International Gala Music Festival',
    location: '36 Guild Street London, UK',
    type: 'gala',
  },
];

export default function EventsScreen({
  onBack,
  onSelectEvent,
  onNavigateToSearch,
  initialTab = 'upcoming',
  forceEmptyState = false,
}) {
  const [activeTab, setActiveTab] = useState(
    forceEmptyState ? 'past' : initialTab
  );

  useEffect(() => {
    setActiveTab(forceEmptyState ? 'past' : initialTab);
  }, [forceEmptyState, initialTab]);

  const renderThumbnail = (type) => {
    switch (type) {
      case 'mothersday':
        return <MothersDayThumb size={76} />;
      case 'jazz':
        return <JazzGuitarThumb size={76} />;
      case 'leadership':
        return <LeadershipThumb size={76} />;
      case 'kids':
        return <KidsThumb size={76} />;
      case 'sneakers':
        return <SneakersThumb size={76} />;
      case 'gala':
        return <GalaMusicThumb size={76} />;
      default:
        return <JazzGuitarThumb size={76} />;
    }
  };

  const isShowingEmpty = activeTab === 'past';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backBtn}>
              <Feather name="arrow-left" size={24} color="#120D26" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Events</Text>
          </View>

          <View style={styles.headerRight}>
            {!isShowingEmpty && onNavigateToSearch && (
              <TouchableOpacity
                onPress={onNavigateToSearch}
                activeOpacity={0.7}
                style={styles.headerIconBtn}
              >
                <Feather name="search" size={21} color="#120D26" />
              </TouchableOpacity>
            )}
            <TouchableOpacity activeOpacity={0.7} style={styles.headerIconBtn}>
              <Feather name="more-vertical" size={21} color="#120D26" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Segmented Pill Tabs: UPCOMING / PAST EVENTS */}
        <View style={styles.tabBarWrapper}>
          <View style={styles.segmentedCapsule}>
            <TouchableOpacity
              style={[
                styles.segmentBtn,
                activeTab === 'upcoming' && styles.segmentBtnActive,
              ]}
              onPress={() => setActiveTab('upcoming')}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.segmentText,
                  activeTab === 'upcoming' && styles.segmentTextActive,
                ]}
              >
                UPCOMING
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.segmentBtn,
                activeTab === 'past' && styles.segmentBtnActive,
              ]}
              onPress={() => setActiveTab('past')}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.segmentText,
                  activeTab === 'past' && styles.segmentTextActive,
                ]}
              >
                PAST EVENTS
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Section */}
        {isShowingEmpty ? (
          /* Empty Events State */
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIllustrationWrap}>
              <EmptyEventsIllustration size={220} />
            </View>

            <Text style={styles.emptyTitle}>No Upcoming Event</Text>
            <Text style={styles.emptySubtitle}>
              Lorem ipsum dolor sit amet, consectetur
            </Text>

            <TouchableOpacity
              style={styles.exploreBtn}
              activeOpacity={0.85}
              onPress={() => setActiveTab('upcoming')}
            >
              <Text style={styles.exploreBtnText}>EXPLORE EVENTS</Text>
              <View style={styles.exploreArrowCircle}>
                <Feather name="arrow-right" size={16} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          /* See All Events List State */
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          >
            {allEventsList.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.eventCard}
                activeOpacity={0.85}
                onPress={() => onSelectEvent && onSelectEvent(item)}
              >
                {/* Left Vector Art Thumbnail */}
                <View style={styles.thumbWrap}>
                  {renderThumbnail(item.type)}
                </View>

                {/* Right Event Info */}
                <View style={styles.cardInfo}>
                  <Text style={styles.cardDate}>{item.date}</Text>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                  <View style={styles.cardLocRow}>
                    <Feather name="map-pin" size={12} color="#747688" style={{ marginRight: 4 }} />
                    <Text style={styles.cardLocText} numberOfLines={1}>
                      {item.location}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#FAFBFD',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 14,
    padding: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    letterSpacing: -0.3,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIconBtn: {
    padding: 6,
  },
  tabBarWrapper: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 28,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  segmentedCapsule: {
    flexDirection: 'row',
    backgroundColor: '#F2F4F7',
    borderRadius: 28,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#747688',
    letterSpacing: 0.5,
  },
  segmentTextActive: {
    color: '#5669FF',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    marginBottom: 14,
    shadowColor: '#394168',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F2F8',
  },
  thumbWrap: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 14,
    paddingRight: 6,
    justifyContent: 'center',
  },
  cardDate: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5669FF',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
    lineHeight: 19,
    marginBottom: 6,
  },
  cardLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardLocText: {
    fontSize: 12,
    color: '#747688',
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  emptyIllustrationWrap: {
    marginBottom: 28,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#747688',
    textAlign: 'center',
    marginBottom: 36,
    lineHeight: 20,
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5669FF',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 28,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  exploreBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.8,
    marginRight: 12,
  },
  exploreArrowCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
