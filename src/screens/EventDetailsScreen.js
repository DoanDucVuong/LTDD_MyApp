import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  Alert,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';

export default function EventDetailsScreen({
  onBack,
  onBuyTicket,
  onPressOrganizer,
  onPressInvite,
  onPressShare,
}) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* Hero Image Section */}
        <View style={styles.heroWrapper}>
          <Image
            source={require('../../assets/concert.jpg')}
            style={styles.heroImage}
            resizeMode="cover"
          />

          {/* Top Bar Overlay */}
          <SafeAreaView style={styles.topBarSafe}>
            <View style={styles.topBar}>
              <TouchableOpacity
                onPress={onBack}
                activeOpacity={0.7}
                style={styles.navBtn}
              >
                <Feather name="arrow-left" size={24} color="#FFFFFF" />
              </TouchableOpacity>

              <Text style={styles.screenTitle}>Event Details</Text>

              <View style={{ flexDirection: 'row', gap: 8 }}>
                {onPressShare && (
                  <TouchableOpacity
                    onPress={onPressShare}
                    activeOpacity={0.7}
                    style={styles.bookmarkBtn}
                  >
                    <Feather name="share-2" size={18} color="#FFFFFF" />
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  onPress={() => setIsBookmarked(!isBookmarked)}
                  activeOpacity={0.7}
                  style={styles.bookmarkBtn}
                >
                  <Ionicons
                    name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={19}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>

          {/* Overlapping Floating Attendees Card */}
          <View style={styles.attendeesCard}>
            <View style={styles.avatarsRow}>
              <Image
                source={require('../../assets/user_avatar.png')}
                style={[styles.miniAvatar, { zIndex: 3 }]}
              />
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
                }}
                style={[styles.miniAvatar, { marginLeft: -10, zIndex: 2 }]}
              />
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
                }}
                style={[styles.miniAvatar, { marginLeft: -10, zIndex: 1 }]}
              />
              <Text style={styles.goingText}>+20 Going</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.inviteBtn}
              onPress={onPressInvite}
            >
              <Text style={styles.inviteBtnText}>Invite</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Details Body */}
        <View style={styles.bodyContent}>
          {/* Big Title */}
          <Text style={styles.eventTitle}>
            International Band Music Concert
          </Text>

          {/* Info Row 1: Date & Time */}
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Feather name="calendar" size={22} color="#5669FF" />
            </View>
            <View style={styles.infoTexts}>
              <Text style={styles.infoTitle}>14 December, 2021</Text>
              <Text style={styles.infoSubtitle}>Tuesday, 4:00PM - 9:00PM</Text>
            </View>
          </View>

          {/* Info Row 2: Location */}
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Feather name="map-pin" size={22} color="#5669FF" />
            </View>
            <View style={styles.infoTexts}>
              <Text style={styles.infoTitle}>Gala Convention Center</Text>
              <Text style={styles.infoSubtitle}>36 Guild Street London, UK</Text>
            </View>
          </View>

          {/* Info Row 3: Organizer */}
          <View style={styles.organizerRow}>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}
              activeOpacity={0.7}
              onPress={onPressOrganizer}
            >
              <Image
                source={require('../../assets/user_avatar.png')}
                style={styles.organizerAvatar}
              />
              <View style={styles.infoTexts}>
                <Text style={styles.infoTitle}>Ashfak Sayem</Text>
                <Text style={styles.infoSubtitle}>Organizer</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setIsFollowing(!isFollowing)}
              activeOpacity={0.8}
              style={[
                styles.followBtn,
                isFollowing && styles.followingBtn,
              ]}
            >
              <Text
                style={[
                  styles.followBtnText,
                  isFollowing && styles.followingBtnText,
                ]}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Section: About Event */}
          <View style={styles.aboutSection}>
            <Text style={styles.aboutHeading}>About Event</Text>
            <Text style={styles.aboutText}>
              Enjoy your favorite dishe and a lovely your friends and family and
              have a great time. Food from local food trucks will be available
              for purchase.{' '}
              <Text style={styles.readMoreText}>Read More...</Text>
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Bar */}
      <View style={styles.bottomBar}>
        <PrimaryButton
          title="BUY TICKET $120"
          onPress={() => {
            if (onBuyTicket) {
              onBuyTicket();
            } else {
              Alert.alert('Thông báo', 'Mua vé thành công!');
            }
          }}
          style={styles.buyButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  heroWrapper: {
    position: 'relative',
    height: 270,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  topBarSafe: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 36 : 10,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  navBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  screenTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  bookmarkBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attendeesCard: {
    position: 'absolute',
    bottom: -22,
    left: 28,
    right: 28,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 6,
  },
  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  goingText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#5669FF',
  },
  inviteBtn: {
    backgroundColor: '#5669FF',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 10,
  },
  inviteBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bodyContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
  },
  eventTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#120D26',
    lineHeight: 38,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: 'rgba(86, 105, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  infoTexts: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 3,
  },
  infoSubtitle: {
    fontSize: 12,
    color: '#747688',
  },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
  },
  organizerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 14,
  },
  followBtn: {
    backgroundColor: 'rgba(86, 105, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  followingBtn: {
    backgroundColor: '#5669FF',
  },
  followBtnText: {
    color: '#5669FF',
    fontSize: 12,
    fontWeight: '600',
  },
  followingBtnText: {
    color: '#FFFFFF',
  },
  aboutSection: {
    marginTop: 6,
  },
  aboutHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 15,
    lineHeight: 25,
    color: '#747688',
  },
  readMoreText: {
    color: '#5669FF',
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 36,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  buyButton: {
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
});
