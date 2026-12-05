import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card, Row, SectionLabel } from '@/components/ui';
import { LOCATIONS } from '@/lib/locations';
import { useStore } from '@/lib/store';

// Building details and floor selection. Tap Floor 1 to see its rooms.
export default function BuildingScreen() {
  const { colors } = useStore();

  return (
    <ScrollView style={{ backgroundColor: colors.page }} contentContainerStyle={styles.scroll}>
      <View style={[styles.hero, { backgroundColor: colors.blue }]}>
        <Text style={styles.kicker}>FIND A BUILDING</Text>
        <Text style={styles.title}>Billy C. Black</Text>
        <Text style={styles.meta}>Building code BCB · Floor 1 available</Text>
      </View>

      <View style={styles.body}>
        <SectionLabel>ABOUT</SectionLabel>
        <Card>
          <Row
            title="Classrooms and campus spaces"
            sub="Albany State University. Floor 1 is mapped; floors 2 and 3 are coming."
            last
          />
        </Card>

        <SectionLabel>{`SELECT A FLOOR · ${LOCATIONS.length} LOCATIONS`}</SectionLabel>
        <Card>
          <Row
            title="Floor 1"
            sub="Classrooms, auditorium, student area"
            href="/floor/1"
          />
          <Row title="Floors 2 & 3" sub="Coming soon" last />
        </Card>

        <SectionLabel>ACCESSIBILITY</SectionLabel>
        <Card>
          <Row
            title="Accessible routes"
            sub="Not mapped yet. Routes are not available in this version."
            last
          />
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 24 },
  hero: { padding: 24, borderBottomWidth: 3, borderBottomColor: '#eaaa00' },
  kicker: { color: '#eaaa00', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
  title: { color: '#fff', fontSize: 32, fontWeight: '800', marginTop: 8 },
  meta: { color: 'rgba(255,255,255,0.85)', fontSize: 15, fontWeight: '600', marginTop: 6 },
  body: { paddingHorizontal: 20 },
});
