import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import { Feather, Ionicons, FontAwesome } from '@expo/vector-icons';
import {
  JazzGuitarThumb,
  MothersDayThumb,
  LeadershipThumb,
} from '../components/EventThumbnails';

const organizerEvents = [
  {
    id: '1',
    date: '1ST MAY- SAT -2:00 PM',
    title: 'A virtual evening of smooth jazz',
    type: 'jazz',
  },
  {
    id: '2',
    date: '1ST MAY- SAT -2:00 PM',
    title: "Jo malone london's mother's day",
    type: 'mothersday',
  },
  {
    id: '3',
    date: '1ST MAY- SAT -2:00 PM',
    title: "Women's leadership conference",
    type: 'leadership',
  },
];

const organizerReviews = [
  {
    id: '1',
    name: 'Rocks Velkeinjen',
    date: '10 Feb',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: '2',
    name: 'Angelina Zolly',
    date: '10 Feb',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: '3',
    name: 'Zenifero Bolex',
    date: '10 Feb',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100',
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
];

export default function OrganizerProfileScreen({
  onBack,
  onSelectEvent,
  initialTab = 'about',
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);

  const renderThumbnail = (type) => {
    switch (type) {
      case 'jazz':
        return <JazzGuitarThumb size={74} />;
      case 'mothersday':
        return <MothersDayThumb size={74} />;
      case 'leadership':
        return <LeadershipThumb size={74} />;
      default:
        return <JazzGuitarThumb size={74} />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} activeOpacity={0.7} style={styles.backBtn}>
            <Feather name="arrow-left" size={24} color="#120D26" />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.moreBtn}>
            <Feather name="more-vertical" size={22} color="#120D26" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Organizer Avatar & Stats */}
          <View style={styles.profileHeader}>
            <View style={styles.avatarWrap}>
              <Image
                source={require('../../assets/user_avatar.png')}
                style={styles.avatarImg}
                resizeMode="cover"
              />
            </View>

            <Text style={styles.userName}>David Silbia</Text>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>350</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statNumber}>346</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
            </View>

            {/* Action Buttons: Follow & Messages */}
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.followBtn, isFollowing && styles.followingBtn]}
                activeOpacity={0.85}
                onPress={() => setIsFollowing(!isFollowing)}
              >
                <Feather
                  name={isFollowing ? 'check' : 'user-plus'}
                  size={16}
                  color="#FFFFFF"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.followBtnText}>
                  {isFollowing ? 'Following' : 'Follow'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.messageBtn}
                activeOpacity={0.85}
                onPress={() => Alert.alert('Tin nhắn', 'Gửi tin nhắn cho David Silbia')}
              >
                <Feather
                  name="message-square"
                  size={16}
                  color="#5669FF"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.messageBtnText}>Messages</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 3 Tabs: ABOUT | EVENT | REVIEWS */}
          <View style={styles.tabsBar}>
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('about')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === 'about' && styles.tabLabelActive,
                ]}
              >
                ABOUT
              </Text>
              {activeTab === 'about' && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('event')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === 'event' && styles.tabLabelActive,
                ]}
              >
                EVENT
              </Text>
              {activeTab === 'event' && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('reviews')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabLabel,
                  activeTab === 'reviews' && styles.tabLabelActive,
                ]}
              >
                REVIEWS
              </Text>
              {activeTab === 'reviews' && <View style={styles.activeTabIndicator} />}
            </TouchableOpacity>
          </View>

          {/* Tab Content Section */}
          <View style={styles.tabContentArea}>
            {activeTab === 'about' && (
              /* Tab 1: About */
              <View style={styles.aboutContainer}>
                <Text
                  style={styles.aboutText}
                  numberOfLines={isAboutExpanded ? undefined : 4}
                >
                  Enjoy your favorite dishe and a lovely your friends and family
                  and have a great time. Food from local food trucks will be
                  available for purchase.{' '}
                  <Text
                    style={styles.readMoreText}
                    onPress={() => setIsAboutExpanded(!isAboutExpanded)}
                  >
                    {isAboutExpanded ? 'Read Less' : 'Read More'}
                  </Text>
                </Text>
              </View>
            )}

            {activeTab === 'event' && (
              /* Tab 2: Events List */
              <View style={styles.eventsContainer}>
                {organizerEvents.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.eventCard}
                    activeOpacity={0.85}
                    onPress={() => onSelectEvent && onSelectEvent(item)}
                  >
                    <View style={styles.thumbWrap}>
                      {renderThumbnail(item.type)}
                    </View>
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardDate}>{item.date}</Text>
                      <Text style={styles.cardTitle} numberOfLines={2}>
                        {item.title}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {activeTab === 'reviews' && (
              /* Tab 3: Reviews List */
              <View style={styles.reviewsContainer}>
                {organizerReviews.map((rev) => (
                  <View key={rev.id} style={styles.reviewItem}>
                    {/* Reviewer Header Row */}
                    <View style={styles.reviewHeaderRow}>
                      <Image
                        source={{ uri: rev.avatar }}
                        style={styles.reviewerAvatar}
                      />
                      <View style={styles.reviewerInfo}>
                        <View style={styles.reviewerNameRow}>
                          <Text style={styles.reviewerName}>{rev.name}</Text>
                          <Text style={styles.reviewDate}>{rev.date}</Text>
                        </View>
                        {/* 5 Yellow Stars */}
                        <View style={styles.starsRow}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <FontAwesome
                              key={star}
                              name="star"
                              size={13}
                              color="#FFC107"
                              style={{ marginRight: 3 }}
                            />
                          ))}
                        </View>
                      </View>
                    </View>

                    {/* Review Comment */}
                    <Text style={styles.reviewComment}>{rev.comment}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </ScrollView>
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
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    padding: 4,
  },
  moreBtn: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  avatarWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#120D26',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    backgroundColor: '#F3F4F6',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#120D26',
    marginTop: 14,
    letterSpacing: -0.2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    gap: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
  },
  statLabel: {
    fontSize: 14,
    color: '#747688',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E2E6EF',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 20,
    width: '100%',
  },
  followBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#5669FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  followingBtn: {
    backgroundColor: '#29D697',
  },
  followBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  messageBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#5669FF',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#5669FF',
  },
  tabsBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
    paddingHorizontal: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    position: 'relative',
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#747688',
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: '#5669FF',
  },
  activeTabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: '25%',
    right: '25%',
    height: 3,
    backgroundColor: '#5669FF',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  tabContentArea: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  aboutContainer: {
    paddingVertical: 6,
  },
  aboutText: {
    fontSize: 15,
    color: '#747688',
    lineHeight: 24,
  },
  readMoreText: {
    color: '#5669FF',
    fontWeight: '600',
  },
  eventsContainer: {
    gap: 12,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 10,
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
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    lineHeight: 21,
  },
  reviewsContainer: {
    gap: 18,
  },
  reviewItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#394168',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F0F2F8',
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E5E7EB',
  },
  reviewerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  reviewerNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
  },
  reviewDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewComment: {
    fontSize: 14,
    color: '#747688',
    lineHeight: 20,
  },
});
