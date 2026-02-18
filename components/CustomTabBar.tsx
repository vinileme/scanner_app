import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';

const TAB_ICONS: Record<string, keyof React.ComponentProps<typeof FontAwesome>['name']> = {
  index: 'th-large',
  historico: 'history',
  favoritos: 'heart',
  ajustes: 'cog',
};

const TAB_LABELS: Record<string, string> = {
  index: 'Início',
  historico: 'Histórico',
  favoritos: 'Favoritos',
  ajustes: 'Ajustes',
};

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const bottomSafe = Platform.OS === 'ios' ? insets.bottom : 16;

  const onScanPress = () => {
    router.push('/scanner');
  };

  const tabRoutes = state.routes.filter((r) => r.name !== 'scan-button');
  const leftTabs = tabRoutes.slice(0, 2);
  const rightTabs = tabRoutes.slice(2, 4);

  return (
    <View style={[styles.container, { paddingBottom: bottomSafe + 8 }]}>
      <View style={styles.tabRow}>
        {leftTabs.map((route, i) => {
          const isFocused = state.index === state.routes.findIndex((r) => r.name === route.name);
          const options = descriptors[route.key].options;
          const label = options.tabBarLabel ?? TAB_LABELS[route.name] ?? route.name;
          const iconName = TAB_ICONS[route.name] ?? 'circle';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <FontAwesome
                name={iconName}
                size={24}
                color={isFocused ? '#2563eb' : '#94a3b8'}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: isFocused ? '#2563eb' : '#94a3b8', fontWeight: isFocused ? '700' : '500' },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}

        <View style={styles.fabWrap}>
          <TouchableOpacity
            style={styles.fab}
            onPress={onScanPress}
            activeOpacity={0.9}
          >
            <FontAwesome name="camera" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {rightTabs.map((route) => {
          const isFocused = state.index === state.routes.findIndex((r) => r.name === route.name);
          const options = descriptors[route.key].options;
          const label = options.tabBarLabel ?? TAB_LABELS[route.name] ?? route.name;
          const iconName = TAB_ICONS[route.name] ?? 'circle';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <FontAwesome
                name={iconName}
                size={24}
                color={isFocused ? '#2563eb' : '#94a3b8'}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: isFocused ? '#2563eb' : '#94a3b8', fontWeight: isFocused ? '700' : '500' },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 16,
    paddingHorizontal: 24,
  },
  tabRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  tab: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 4,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 4,
  },
  fabWrap: {
    position: 'absolute',
    left: '50%',
    top: -24,
    marginLeft: -28,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: { elevation: 8 },
    }),
  },
});
