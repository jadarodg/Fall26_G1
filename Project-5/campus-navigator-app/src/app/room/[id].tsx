import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { FloorMap } from '@/components/floor-map';
import { Card, PrimaryButton, Row, SectionLabel } from '@/components/ui';
import { findLocation, typeLabel } from '@/lib/locations';
import { useStore } from '@/lib/store';

// One room: where it is on the Floor 1 map, its details, and a Save button.
export default function RoomScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, isSaved, toggleSaved } = useStore();
  const loc = findLocation(id);

  if (!loc) {
    return (
      <View style={[styles.missing, { backgroundColor: colors.page }]}>
        <Text style={{ color: colors.muted }}>We couldn&apos;t find that room.</Text>
      </View>
    );
  }

  const saved = isSaved(loc.id);

  return (
    <ScrollView style={{ backgroundColor: colors.page }} contentContainerStyle={styles.scroll}>
      <View style={[styles.hero, { backgroundColor: colors.blue }]}>
        <Text style={styles.kicker}>BILLY C. BLACK · FLOOR 1</Text>
        <Text style={styles.title}>{loc.name}</Text>
        <Text style={styles.meta}>{typeLabel(loc.type)}</Text>
      </View>

      <View style={styles.body}>
        <SectionLabel>WHERE IT IS</SectionLabel>
        <FloorMap highlightId={loc.id} />

        <SectionLabel>DETAILS</SectionLabel>
        <Card>
          <Row title="Billy C. Black Building (BCB)" sub="Floor 1" />
          <Row
            title={loc.room_number ? `Room ${loc.room_number}` : loc.name}
            sub={loc.description}
            last
          />
        </Card>

        <PrimaryButton
          label={saved ? 'Remove from Saved' : 'Save room'}
          onPress={() => toggleSaved(loc.id)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hero: { padding: 24, borderBottomWidth: 3, borderBottomColor: '#eaaa00' },
  kicker: { color: '#eaaa00', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  title: { color: '#fff', fontSize: 32, fontWeight: '800', marginTop: 8 },
  meta: { color: 'rgba(255,255,255,0.85)', fontSize: 15, fontWeight: '600', marginTop: 6 },
  body: { paddingHorizontal: 20 },
});
