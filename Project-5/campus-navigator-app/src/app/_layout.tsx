import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import { BackButton } from '@/components/ui';
import { StoreProvider, useStore } from '@/lib/store';

function TabIcon({ symbol }: { symbol: string }) {
  return <Text style={{ fontSize: 20 }}>{symbol}</Text>;
}

function AppTabs() {
  const { colors, dark } = useStore();
  const header = {
    headerStyle: { backgroundColor: colors.blue },
    headerTintColor: '#ffffff',
    headerTitleStyle: { fontWeight: '800' as const },
  };

  return (
    <>
      <StatusBar style="light" />
      <Tabs
        backBehavior="history"
        screenOptions={{
          ...header,
          tabBarActiveTintColor: dark ? colors.accent : colors.blue,
          tabBarInactiveTintColor: colors.muted,
          tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.line },
          sceneStyle: { backgroundColor: colors.page },
        }}>
        {/* The three tabs from the Figma prototype */}
        <Tabs.Screen
          name="index"
          options={{ title: 'Map', headerShown: false, tabBarIcon: () => <TabIcon symbol="🗺️" /> }}
        />
        <Tabs.Screen
          name="saved"
          options={{ title: 'Saved', headerShown: false, tabBarIcon: () => <TabIcon symbol="🔖" /> }}
        />
        <Tabs.Screen
          name="settings"
          options={{ title: 'Settings', headerShown: false, tabBarIcon: () => <TabIcon symbol="⚙️" /> }}
        />

        {/* Pages you reach by tapping: they are not tabs, so they are hidden from the tab bar */}
        <Tabs.Screen name="building" options={{ title: 'Billy C. Black', href: null, headerLeft: () => <BackButton /> }} />
        <Tabs.Screen name="floor/[id]" options={{ title: 'Floor 1', href: null, headerLeft: () => <BackButton /> }} />
        <Tabs.Screen name="room/[id]" options={{ title: 'Room', href: null, headerLeft: () => <BackButton /> }} />
      </Tabs>
    </>
  );
}

export default function RootLayout() {
  return (
    <StoreProvider>
      <AppTabs />
    </StoreProvider>
  );
}
