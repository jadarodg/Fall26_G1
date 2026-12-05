import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { FloorMap } from '@/components/floor-map';
import { Card, Row, SectionLabel } from '@/components/ui';
import { hasMarker, LOCATIONS, searchLocations, typeLabel } from '@/lib/locations';
import { useStore } from '@/lib/store';

// Floor 1 list. Tap a room to open it and see it on the map.
export default function FloorScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isSaved } = useStore();
  const [query, setQuery] = useState('');

  const onFloor = id === '1';
  const q = query.trim();
  const rooms = onFloor ? (q ? searchLocations(q) : LOCATIONS) : [];
  const classrooms = rooms.filter((loc) => loc.type === 'ROOM');
  const others = rooms.filter((loc) => loc.type !== 'ROOM');

  function list(items: typeof rooms) {
    return (
      <Card>
        {items.map((loc, index) => (
          <Row
            key={loc.id}
            title={loc.name}
            sub={`${typeLabel(loc.type)} · Floor 1${hasMarker(loc.id) ? '' : ' · No map marker yet'}`}
            badge={isSaved(loc.id) ? 'Saved' : undefined}
            href={`/room/${loc.id}`}
            last={index === items.length - 1}
          />
        ))}
      </Card>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.page }}
      contentContainerStyle={styles.scroll}
      keyboardShouldPersistTaps="handled">
      <View style={[styles.hero, { backgroundColor: colors.blue }]}>
        <Text style={styles.kicker}>BILLY C. BLACK</Text>
        <Text style={styles.title}>Floor {id}</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search rooms on this floor"
          placeholderTextColor="#8a93a3"
          style={styles.input}
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel="Search rooms on this floor"
        />
      </View>

      <View style={styles.body}>
        {onFloor && !q ? (
          <>
            <SectionLabel>FLOOR PLAN</SectionLabel>
            <FloorMap />
          </>
        ) : null}
        {classrooms.length > 0 ? (
          <>
            <SectionLabel>CLASSROOMS</SectionLabel>
            {list(classrooms)}
          </>
        ) : null}
        {others.length > 0 ? (
          <>
            <SectionLabel>OTHER SPACES</SectionLabel>
            {list(others)}
          </>
        ) : null}
        {rooms.length === 0 ? (
          <Text style={[styles.empty, { color: colors.muted }]}>
            {onFloor ? `No rooms match "${q}".` : `Floor ${id} isn't available yet.`}
          </Text>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 24 },
  hero: { padding: 24, borderBottomWidth: 3, borderBottomColor: '#eaaa00' },
  kicker: { color: '#eaaa00', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  title: { color: '#fff', fontSize: 32, fontWeight: '800', marginTop: 8 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    marginTop: 14,
    color: '#13213d',
  },
  body: { paddingHorizontal: 20 },
  empty: { textAlign: 'center', marginTop: 28, fontSize: 14 },
});
