import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useStore } from '@/lib/store';

// Gold header used on the Home, Saved and Settings tabs.
export function GoldHeader({ title, tagline }: { title: string; tagline: string }) {
  return (
    <View style={styles.gold}>
      <View style={styles.goldTop}>
        <Text style={styles.brand}>ASU</Text>
        <Text style={styles.label}>CAMPUS MAP</Text>
      </View>
      <Text style={styles.goldTitle}>{title}</Text>
      <Text style={styles.goldTag}>{tagline}</Text>
    </View>
  );
}

export function SectionLabel({ children }: { children: string }) {
  const { colors } = useStore();
  return <Text style={[styles.sectionLabel, { color: colors.muted }]}>{children}</Text>;
}

// A white rounded card that groups rows.
export function Card({ children }: { children: React.ReactNode }) {
  const { colors } = useStore();
  return <View style={[styles.card, { backgroundColor: colors.card }]}>{children}</View>;
}

type RowProps = {
  title: string;
  sub?: string;
  value?: string;
  badge?: string;
  onPress?: () => void;
  href?: string;
  last?: boolean;
};

// One tappable row. Use onPress or href.
export function Row({ title, sub, value, badge, onPress, href, last }: RowProps) {
  const { colors } = useStore();
  const body = (
    <View style={[styles.row, !last && { borderBottomWidth: 1, borderBottomColor: colors.line }]}>
      <View style={styles.rowText}>
        <Text style={[styles.rowTitle, { color: colors.ink }]}>{title}</Text>
        {sub ? <Text style={[styles.rowSub, { color: colors.muted }]}>{sub}</Text> : null}
      </View>
      {badge ? (
        <Text style={[styles.badge, { color: colors.accent, borderColor: colors.accent }]}>{badge}</Text>
      ) : null}
      {value ? <Text style={[styles.rowValue, { color: colors.muted }]}>{value}</Text> : null}
      {onPress || href ? <Text style={[styles.chevron, { color: colors.muted }]}>›</Text> : null}
    </View>
  );
  if (href) {
    return (
      <Pressable accessibilityRole="button" onPress={() => router.navigate(href as never)}>
        {body}
      </Pressable>
    );
  }
  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress}>
        {body}
      </Pressable>
    );
  }
  return body;
}

export function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors } = useStore();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.blue, opacity: pressed ? 0.85 : 1 },
      ]}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

// "‹ Back" button for the header of pages reached by tapping.
export function BackButton() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      onPress={() => (router.canGoBack() ? router.back() : router.navigate('/'))}
      style={{ paddingHorizontal: 16 }}>
      <Text style={{ color: '#ffffff', fontSize: 30, lineHeight: 30 }}>‹</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  gold: {
    backgroundColor: '#eaaa00',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 26,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  goldTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  brand: { color: '#0033a0', fontSize: 44, fontWeight: '800' },
  label: { color: '#0033a0', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  goldTitle: { color: '#0033a0', fontSize: 34, fontWeight: '800', marginTop: 10 },
  goldTag: { color: '#0033a0', fontSize: 15, fontWeight: '600', marginTop: 4 },
  sectionLabel: { fontSize: 12, fontWeight: '800', letterSpacing: 1, marginBottom: 8, marginTop: 20 },
  card: { borderRadius: 22, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 10 },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 15, fontWeight: '700' },
  rowSub: { fontSize: 13, marginTop: 2 },
  rowValue: { fontSize: 14 },
  chevron: { fontSize: 24, marginLeft: 4 },
  badge: {
    fontSize: 10,
    fontWeight: '800',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderRadius: 999,
    overflow: 'hidden',
    textTransform: 'uppercase',
  },
  button: { borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '800' },
});
