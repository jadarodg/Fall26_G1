import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, GoldHeader, Row } from '@/components/ui';
import { findLocation, typeLabel } from '@/lib/locations';
import { useStore } from '@/lib/store';

// Rooms saved from the room page. They stay on the phone.
export default function SavedScreen() {
  const { colors, saved } = useStore();
  const rooms = saved.map((id) => findLocation(id)).filter((loc) => loc !== undefined);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.gold }}>
      <ScrollView style={{ backgroundColor: colors.page }} contentContainerStyle={styles.scroll}>
        <GoldHeader title="Saved" tagline="Rooms you want to find again." />
        <View style={styles.body}>
          {rooms.length > 0 ? (
            <Card>
              {rooms.map((loc, index) => (
                <Row
                  key={loc.id}
                  title={loc.name}
                  sub={`${typeLabel(loc.type)} · Floor 1`}
                  href={`/room/${loc.id}`}
                  last={index === rooms.length - 1}
                />
              ))}
            </Card>
          ) : (
            <View style={styles.empty}>
              <Text style={[styles.emptyTitle, { color: colors.muted }]}>No saved rooms yet.</Text>
              <Text style={{ color: colors.muted, textAlign: 'center' }}>
                Open a room and tap Save room.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 24 },
  body: { paddingHorizontal: 20, paddingTop: 20 },
  empty: { alignItems: 'center', marginTop: 40, gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '700' },
});
