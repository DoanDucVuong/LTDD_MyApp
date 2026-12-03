import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Animated,
  Dimensions,
  Platform,
  Alert,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import DrawerMenu from '../components/DrawerMenu';
import InviteIllustration from '../components/InviteIllustration';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const categories = [
  { id: 'sports', name: 'Sports', color: '#F0635A', iconType: 'ion', iconName: 'basketball' },
  { id: 'music', name: 'Music', color: '#F59762', iconType: 'ion', iconName: 'musical-notes' },
  { id: 'food', name: 'Food', color: '#29D697', iconType: 'ion', iconName: 'restaurant' },
  { id: 'art', name: 'Art', color: '#46CDFB', iconType: 'ion', iconName: 'color-palette' },
];

export default function HomeScreen({
  onSelectEvent,
  onSignOut,
  initialDrawerOpen = false,
  userName = 'Ashfak Sayem',
  onNavigateToSearch,
  onNavigateToMap,
  onNavigateToEvents,
  onNavigateToProfile,
  onNavigateToNotifications,
  onNavigateToInvite,
}) {
  const [activeCategory, setActiveCategory] = useState('sports');
  const [activeTab, setActiveTab] = useState('explore');
  const [isDrawerOpen, setIsDrawerOpen] = useState(initialDrawerOpen);
  const [selectedDrawerItem, setSelectedDrawerItem] = useState('profile');

  // Animation values for 3D Drawer Effect
  const drawerAnim = useRef(new Animated.Value(initialDrawerOpen ? 1 : 0)).current;

  const toggleDrawer = () => {
    if (isDrawerOpen) {
      Animated.timing(drawerAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setIsDrawerOpen(false));
    } else {
      setIsDrawerOpen(true);
      Animated.timing(drawerAnim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }).start();
    }
  };

  const mainScreenTranslateX = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, SCREEN_WIDTH * 0.68],
  });

  const mainScreenScale = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.84],
  });

  const mainScreenBorderRadius = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 32],
  });

  return (
    <View style={styles.container}>
      {/* Drawer Menu in the background */}
      <View style={styles.drawerWrapper}>
        <DrawerMenu
          activeItem={selectedDrawerItem}
          userName={userName}
          onSelectItem={(itemId) => {
            setSelectedDrawerItem(itemId);
            toggleDrawer();
            if (itemId === 'profile' && onNavigateToProfile) {
              onNavigateToProfile();
            } else if ((itemId === 'calender' || itemId === 'bookmark') && onNavigateToEvents) {
              onNavigateToEvents();
            } else {
              Alert.alert('Thông báo', `Đã chọn mục "${itemId}".`);
            }
          }}
          onSignOut={onSignOut}
        />
      </View>

      {/* Main Screen Content with 3D Slide Scale */}
      <Animated.View
        style={[
          styles.mainScreen,
          {
            transform: [
              { translateX: mainScreenTranslateX },
              { scale: mainScreenScale },
            ],
            borderRadius: mainScreenBorderRadius,
          },
        ]}
      >
        {/* If drawer is open, clicking anywhere on the main screen closes drawer */}
        {isDrawerOpen && (
          <TouchableOpacity
            style={styles.drawerOverlay}
            activeOpacity={1}
            onPress={toggleDrawer}
          />
        )}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          bounces={false}
        >
          {/* Royal Blue Curved Header */}
          <View style={styles.header}>
            <SafeAreaView>
              {/* Top Row: Drawer Menu, Location, Bell */}
              <View style={styles.topRow}>
                <TouchableOpacity onPress={toggleDrawer} style={styles.menuIconBtn}>
                  <Feather name="menu" size={24} color="#FFFFFF" />
                </TouchableOpacity>

                <View style={styles.locationContainer}>
                  <View style={styles.locationDropdownRow}>
                    <Text style={styles.locationLabel}>Current Location</Text>
                    <Feather name="chevron-down" size={14} color="#D2D6FF" />
                  </View>
                  <Text style={styles.locationCity}>New York, USA</Text>
                </View>

                <TouchableOpacity
                  style={styles.bellBtn}
                  activeOpacity={0.8}
                  onPress={onNavigateToNotifications}
                >
                  <Feather name="bell" size={20} color="#FFFFFF" />
                  <View style={styles.bellBadge} />
                </TouchableOpacity>
              </View>

              {/* Search & Filter Bar */}
              <View style={styles.searchRow}>
                <TouchableOpacity
                  style={styles.searchBar}
                  activeOpacity={0.85}
                  onPress={onNavigateToSearch}
                >
                  <Feather name="search" size={20} color="#FFFFFF" style={styles.searchIcon} />
                  <View style={styles.searchDivider} />
                  <Text style={[styles.searchInput, { color: 'rgba(255, 255, 255, 0.75)', paddingTop: 2 }]}>
                    Search...
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.filterBtn}
                  activeOpacity={0.85}
                  onPress={onNavigateToSearch}
                >
                  <View style={styles.filterIconCircle}>
                    <Ionicons name="options" size={14} color="#5669FF" />
                  </View>
                  <Text style={styles.filterText}>Filters</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>

            {/* Category Chips Overlapping Header Bottom */}
            <View style={styles.categoryOuter}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryScroll}
              >
                {categories.map((cat) => {
                  const isSelected = activeCategory === cat.id;
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      onPress={() => setActiveCategory(cat.id)}
                      activeOpacity={0.8}
                      style={[
                        styles.categoryChip,
                        { backgroundColor: cat.color },
                        isSelected && styles.categoryChipSelected,
                      ]}
                    >
                      <Ionicons name={cat.iconName} size={16} color="#FFFFFF" />
                      <Text style={styles.categoryText}>{cat.name}</Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          </View>

          {/* Section: Upcoming Events */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity
              style={styles.seeAllBtn}
              activeOpacity={0.7}
              onPress={onNavigateToEvents}
            >
              <Text style={styles.seeAllText}>See All</Text>
              <Feather name="play" size={10} color="#747688" style={{ marginLeft: 3 }} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.eventsScroll}
          >
            {/* Event Card 1 */}
            <TouchableOpacity
              onPress={onSelectEvent}
              activeOpacity={0.9}
              style={styles.eventCard}
            >
              <View style={styles.eventImageWrap}>
                <Image
                  source={require('../../assets/concert.jpg')}
                  style={styles.eventCardImg}
                  resizeMode="cover"
                />

                {/* Date Badge */}
                <View style={styles.dateBadge}>
                  <Text style={styles.dateDay}>10</Text>
                  <Text style={styles.dateMonth}>JUNE</Text>
                </View>

                {/* Bookmark Button */}
                <View style={styles.cardBookmark}>
                  <Ionicons name="bookmark" size={14} color="#EB5757" />
                </View>
              </View>

              <Text style={styles.cardTitle} numberOfLines={1}>
                International Band Music Concert
              </Text>

              {/* Attendees Row */}
              <View style={styles.attendeesRow}>
                <Image
                  source={require('../../assets/user_avatar.png')}
                  style={[styles.smallAvatar, { zIndex: 3 }]}
                />
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
                  }}
                  style={[styles.smallAvatar, { marginLeft: -8, zIndex: 2 }]}
                />
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
                  }}
                  style={[styles.smallAvatar, { marginLeft: -8, zIndex: 1 }]}
                />
                <Text style={styles.goingNumber}>+20 Going</Text>
              </View>

              {/* Location */}
              <View style={styles.cardLocationRow}>
                <Feather name="map-pin" size={13} color="#747688" />
                <Text style={styles.cardLocationText} numberOfLines={1}>
                  36 Guild Street London, UK
                </Text>
              </View>
            </TouchableOpacity>

            {/* Event Card 2 */}
            <TouchableOpacity
              onPress={onSelectEvent}
              activeOpacity={0.9}
              style={styles.eventCard}
            >
              <View style={[styles.eventImageWrap, { backgroundColor: '#E2F2FD' }]}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
                  }}
                  style={styles.eventCardImg}
                  resizeMode="cover"
                />

                <View style={styles.dateBadge}>
                  <Text style={styles.dateDay}>10</Text>
                  <Text style={styles.dateMonth}>JUNE</Text>
                </View>

                <View style={styles.cardBookmark}>
                  <Ionicons name="bookmark" size={14} color="#EB5757" />
                </View>
              </View>

              <Text style={styles.cardTitle} numberOfLines={1}>
                Jo Malone London’s Mother’s Day...
              </Text>

              <View style={styles.attendeesRow}>
                <Image
                  source={require('../../assets/user_avatar.png')}
                  style={[styles.smallAvatar, { zIndex: 3 }]}
                />
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
                  }}
                  style={[styles.smallAvatar, { marginLeft: -8, zIndex: 2 }]}
                />
                <Text style={styles.goingNumber}>+20 Going</Text>
              </View>

              <View style={styles.cardLocationRow}>
                <Feather name="map-pin" size={13} color="#747688" />
                <Text style={styles.cardLocationText} numberOfLines={1}>
                  Radius Gallery London, UK
                </Text>
              </View>
            </TouchableOpacity>
          </ScrollView>

          {/* Section: Invite Your Friends Banner */}
          <View style={styles.inviteBanner}>
            <View style={styles.inviteLeft}>
              <Text style={styles.inviteTitle}>Invite your friends</Text>
              <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.invitePillBtn}
                onPress={onNavigateToInvite}
              >
                <Text style={styles.invitePillText}>INVITE</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.inviteRight}>
              <InviteIllustration width={115} height={90} />
            </View>
          </View>

          {/* Section: Nearby You */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nearby You</Text>
            <TouchableOpacity style={styles.seeAllBtn} activeOpacity={0.7} onPress={onNavigateToEvents}>
              <Text style={styles.seeAllText}>See All</Text>
              <Feather name="play" size={10} color="#747688" style={{ marginLeft: 3 }} />
            </TouchableOpacity>
          </View>

          {/* Nearby preview card */}
          <TouchableOpacity
            onPress={onSelectEvent}
            activeOpacity={0.9}
            style={styles.nearbyCard}
          >
            <Image
              source={require('../../assets/concert.jpg')}
              style={styles.nearbyImg}
            />
            <View style={styles.nearbyContent}>
              <Text style={styles.nearbyDate}>1st May- Sat -2:00 PM</Text>
              <Text style={styles.nearbyTitle} numberOfLines={1}>
                A Virtual Evening of Smooth Jazz
              </Text>
              <View style={styles.cardLocationRow}>
                <Feather name="map-pin" size={12} color="#747688" />
                <Text style={styles.cardLocationText}>Lot 13 - Oakland, CA</Text>
              </View>
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom Tab Bar */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            onPress={() => setActiveTab('explore')}
            style={styles.tabBtn}
          >
            <Feather
              name="compass"
              size={22}
              color={activeTab === 'explore' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'explore' && styles.tabLabelActive,
              ]}
            >
              Explore
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveTab('events');
              if (onNavigateToEvents) onNavigateToEvents();
            }}
            style={styles.tabBtn}
          >
            <Feather
              name="calendar"
              size={22}
              color={activeTab === 'events' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'events' && styles.tabLabelActive,
              ]}
            >
              Events
            </Text>
          </TouchableOpacity>

          {/* Center Floating Plus Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.centerPlusBtn}
            onPress={() => Alert.alert('Tạo sự kiện', 'Tính năng tạo sự kiện mới đang được phát triển.')}
          >
            <Feather name="plus" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveTab('map');
              if (onNavigateToMap) onNavigateToMap();
            }}
            style={styles.tabBtn}
          >
            <Feather
              name="map-pin"
              size={22}
              color={activeTab === 'map' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'map' && styles.tabLabelActive,
              ]}
            >
              Map
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setActiveTab('profile');
              if (onNavigateToProfile) onNavigateToProfile();
            }}
            style={styles.tabBtn}
          >
            <Feather
              name="user"
              size={22}
              color={activeTab === 'profile' ? '#5669FF' : '#747688'}
            />
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'profile' && styles.tabLabelActive,
              ]}
            >
              Profile
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  drawerWrapper: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  mainScreen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: -8, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 12,
  },
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 99,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingBottom: 95,
  },
  header: {
    backgroundColor: '#4A5AE8',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 36 : 10,
    paddingBottom: 22,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  menuIconBtn: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  locationContainer: {
    alignItems: 'center',
  },
  locationDropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationLabel: {
    fontSize: 12,
    color: '#D2D6FF',
  },
  locationCity: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  bellBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  bellBadge: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00F8FF',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
  },
  filterIconCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  categoryOuter: {
    marginTop: 6,
    marginHorizontal: -20,
  },
  categoryScroll: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  categoryChipSelected: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 22,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    color: '#747688',
  },
  eventsScroll: {
    paddingHorizontal: 20,
    gap: 16,
  },
  eventCard: {
    width: 235,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F0F2F6',
  },
  eventImageWrap: {
    width: '100%',
    height: 130,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 12,
  },
  eventCardImg: {
    width: '100%',
    height: '100%',
  },
  dateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
  },
  dateDay: {
    color: '#EB5757',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 18,
  },
  dateMonth: {
    color: '#EB5757',
    fontSize: 9,
    fontWeight: '700',
  },
  cardBookmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 7,
    padding: 5,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 8,
  },
  attendeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  smallAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  goingNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5669FF',
    marginLeft: 6,
  },
  cardLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardLocationText: {
    fontSize: 12,
    color: '#747688',
    flex: 1,
  },
  inviteBanner: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#D7FAFD',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    overflow: 'hidden',
  },
  inviteLeft: {
    flex: 1,
  },
  inviteTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 4,
  },
  inviteSubtitle: {
    fontSize: 13,
    color: '#484D70',
    marginBottom: 10,
  },
  invitePillBtn: {
    backgroundColor: '#00F8FF',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  invitePillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  inviteRight: {
    width: 115,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nearbyCard: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F2F6',
    marginBottom: 16,
  },
  nearbyImg: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  nearbyContent: {
    flex: 1,
  },
  nearbyDate: {
    fontSize: 12,
    color: '#5669FF',
    fontWeight: '600',
    marginBottom: 4,
  },
  nearbyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 6,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 70,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingBottom: Platform.OS === 'ios' ? 14 : 0,
    paddingHorizontal: 6,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    fontSize: 11,
    color: '#747688',
    marginTop: 3,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#5669FF',
    fontWeight: '700',
  },
  centerPlusBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -24,
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
