import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, GoldHeader, Row, SectionLabel } from '@/components/ui';
import { useStore } from '@/lib/store';

// Settings from the Figma prototype. Appearance really changes the app;
// the other rows are shown but not built yet.
export default function SettingsScreen() {
  const { colors, dark, setDark, accessibleRoutes, setAccessibleRoutes } = useStore();

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.gold }}>
      <ScrollView style={{ backgroundColor: colors.page }} contentContainerStyle={styles.scroll}>
        <GoldHeader title="Settings" tagline="Your campus. Your way around." />
        <View style={styles.body}>
          <SectionLabel>MAP & ROUTES</SectionLabel>
          <Card>
            <Row title="Campus" sub="Only Albany State is mapped" value="Albany State" />
            <View style={[styles.switchRow, { borderBottomColor: colors.line }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, { color: colors.ink }]}>Accessible routes</Text>
                <Text style={[styles.sub, { color: colors.muted }]}>Saved for when routing is added</Text>
              </View>
              <Switch
                value={accessibleRoutes}
                onValueChange={setAccessibleRoutes}
                trackColor={{ true: colors.blue }}
                accessibilityLabel="Accessible routes"
              />
            </View>
            <View style={styles.switchRow}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, { color: colors.ink }]}>Dark appearance</Text>
                <Text style={[styles.sub, { color: colors.muted }]}>{dark ? 'Dark' : 'Light'}</Text>
              </View>
              <Switch
                value={dark}
                onValueChange={setDark}
                trackColor={{ true: colors.blue }}
                accessibilityLabel="Dark appearance"
              />
            </View>
          </Card>

          <SectionLabel>PERMISSIONS & ALERTS</SectionLabel>
          <Card>
            <Row title="Location access" sub="Not built yet" />
            <Row title="Notifications" sub="Not built yet" last />
          </Card>
          <Text style={[styles.footer, { color: colors.muted }]}>ASU Campus Map · Version 1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 24 },
  body: { paddingHorizontal: 20 },
  switchRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  title: { fontSize: 15, fontWeight: '700' },
  sub: { fontSize: 13, marginTop: 2 },
  footer: { textAlign: 'center', marginTop: 24, fontSize: 12 },
});
