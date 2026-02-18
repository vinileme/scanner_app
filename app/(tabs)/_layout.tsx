import React from 'react';
import { Tabs } from 'expo-router';
import { CustomTabBar } from '@/components/CustomTabBar';
import FontAwesome from '@expo/vector-icons/FontAwesome';

function TabIcon({ name, color }: { name: keyof React.ComponentProps<typeof FontAwesome>['name']; color: string }) {
  return <FontAwesome size={24} color={color} name={name} />;
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Início', tabBarIcon: ({ color }) => <TabIcon name="th-large" color={color} /> }} />
      <Tabs.Screen name="historico" options={{ title: 'Histórico', tabBarIcon: ({ color }) => <TabIcon name="history" color={color} /> }} />
      <Tabs.Screen
        name="scan-button"
        options={{
          title: 'Scan',
          tabBarButton: () => null,
        }}
      />
      <Tabs.Screen name="favoritos" options={{ title: 'Favoritos', tabBarIcon: ({ color }) => <TabIcon name="heart" color={color} /> }} />
      <Tabs.Screen name="ajustes" options={{ title: 'Ajustes', tabBarIcon: ({ color }) => <TabIcon name="cog" color={color} /> }} />
    </Tabs>
  );
}
