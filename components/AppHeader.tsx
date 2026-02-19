import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, StatusBar } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const CONTENT_PADDING_TOP_IOS = 8;
const CONTENT_PADDING_TOP_ANDROID = 12;
const ANDROID_STATUS_BAR_MIN = 28;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.8)',
  },
  greeting: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
    borderWidth: 2,
    borderColor: '#fff',
  },
});

type AppHeaderProps = {
  userName?: string;
  title: string;
  showNotification?: boolean;
  onNotificationPress?: () => void;
};

export function AppHeader({
  userName = 'Alex',
  title,
  showNotification = true,
  onNotificationPress,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();

  const paddingTop = (() => {
    if (Platform.OS === 'ios') {
      return insets.top + CONTENT_PADDING_TOP_IOS;
    }
    const statusBarHeight =
      Math.max(
        insets.top,
        StatusBar.currentHeight ?? 0,
        ANDROID_STATUS_BAR_MIN
      ) + CONTENT_PADDING_TOP_ANDROID;
    return statusBarHeight;
  })();

  return (
    <View style={[styles.header, { paddingTop }]}>
      <View>
        <Text style={styles.greeting}>Bom dia, {userName} 👋</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      <TouchableOpacity style={styles.bellBtn} onPress={onNotificationPress} activeOpacity={0.7}>
        <FontAwesome name="bell" size={20} color="#475569" />
        {showNotification && <View style={styles.badge} />}
      </TouchableOpacity>
    </View>
  );
}
