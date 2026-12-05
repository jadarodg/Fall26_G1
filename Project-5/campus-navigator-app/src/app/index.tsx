import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, GoldHeader, Row, SectionLabel } from '@/components/ui';
import { searchLocations, typeLabel } from '@/lib/locations';
import { useStore } from '@/lib/store';

// Home screen: search for a room, or go through Building > Floor 1.
export default function HomeScreen() {
  const { colors } = useStore();
  const [query, setQuery] = useState('');
  const q = query.trim();
  const results = q ? searchLocations(q) : [];

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.gold }]}>
      <ScrollView
        style={{ backgroundColor: colors.page }}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled">
        <GoldHeader title="Navigate" tagline="Your campus. Your way around." />

        <View style={styles.body}>
          <SectionLabel>FIND A ROOM</SectionLabel>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Try BCB 119 or auditorium"
            placeholderTextColor={colors.muted}
            style={[styles.input, { backgroundColor: colors.card, color: colors.ink, borderColor: colors.line }]}
            autoCorrect={false}
            autoCapitalize="none"
            clearButtonMode="while-editing"
            accessibilityLabel="Search for a room"
          />

          {q && results.length > 0 ? (
            <View style={{ marginTop: 10 }}>
              <Card>
                {results.slice(0, 8).map((loc, index, list) => (
                  <Row
                    key={loc.id}
                    title={loc.name}
                    sub={`${typeLabel(loc.type)} · Billy C. Black · Floor 1`}
                    href={`/room/${loc.id}`}
                    last={index === list.length - 1}
                  />
                ))}
              </Card>
            </View>
          ) : null}
          {q && results.length === 0 ? (
            <Text style={[styles.empty, { color: colors.muted }]}>
              No room matches &quot;{q}&quot;. Check the number, or browse the building.
            </Text>
          ) : null}

          <SectionLabel>GET STARTED</SectionLabel>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate('/building')}
            style={({ pressed }) => [
              styles.primary,
              { backgroundColor: colors.blue, opacity: pressed ? 0.88 : 1 },
            ]}>
            <View style={styles.primaryIcon}>
              <Text style={{ fontSize: 20 }}>🔍</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.primaryTitle}>Find a Building</Text>
              <Text style={styles.primarySub}>Billy C. Black (BCB), Floor 1</Text>
            </View>
            <Text style={styles.primaryChevron}>›</Text>
          </Pressable>

          <SectionLabel>MORE</SectionLabel>
          <Card>
            <Row title="Saved rooms" sub="Rooms you want to find again" onPress={() => router.navigate('/saved')} />
            <Row
              title="Settings"
              sub="Appearance and preferences"
              onPress={() => router.navigate('/settings')}
              last
            />
          </Card>
          <Text style={[styles.footer, { color: colors.muted }]}>ASU Campus Map · Version 1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingBottom: 24 },
  body: { paddingHorizontal: 20 },
  input: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15 },
  empty: { textAlign: 'center', marginTop: 18, fontSize: 14 },
  primary: { borderRadius: 22, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 },
  primaryIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#eaaa00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryTitle: { color: '#fff', fontSize: 17, fontWeight: '800' },
  primarySub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 2 },
  primaryChevron: { color: '#eaaa00', fontSize: 26 },
  footer: { textAlign: 'center', marginTop: 24, fontSize: 12 },
});
