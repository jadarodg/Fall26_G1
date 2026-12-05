import { Image, StyleSheet, Text, View } from 'react-native';

import { illustratedPoints } from '@/data/map-points';
import { useStore } from '@/lib/store';

// The illustration is 1448 x 1086 pixels and the marker positions use the same pixels,
// so a marker's place on screen is just its pixel position as a percentage.
const WIDTH = 1448;
const HEIGHT = 1086;

export function FloorMap({ highlightId }: { highlightId?: string }) {
  const { colors } = useStore();
  const point = highlightId ? illustratedPoints[highlightId] : undefined;

  return (
    <View style={[styles.wrap, { backgroundColor: colors.card }]}>
      <View style={styles.imageBox} collapsable={false}>
        <Image
          source={require('@/data/bcb-floor-1-clean.png')}
          style={styles.image}
          resizeMode="contain"
          accessibilityLabel="Billy C. Black Building Floor 1 map"
        />
        {point ? (
          <View
            style={[
              styles.pin,
              { left: `${(point[0] / WIDTH) * 100}%`, top: `${(point[1] / HEIGHT) * 100}%` },
            ]}>
            <View style={styles.pinPulse} />
            <View style={styles.pinDot} />
          </View>
        ) : null}
      </View>
      {highlightId && !point ? (
        <Text style={[styles.note, { color: colors.muted }]}>
          This room has no confirmed spot on the map yet, so only its details are shown.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: 22, overflow: 'hidden' },
  imageBox: { width: '100%', aspectRatio: WIDTH / HEIGHT },
  image: { width: '100%', height: '100%' },
  // The pin is a 0x0 box at the room's position. The dot and the ring are placed
  // with fixed offsets so they are centered on that point on every platform.
  pin: { position: 'absolute', width: 0, height: 0, zIndex: 10, elevation: 10 },
  pinPulse: {
    position: 'absolute',
    left: -22,
    top: -22,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(212,50,31,0.35)',
  },
  pinDot: {
    position: 'absolute',
    left: -11,
    top: -11,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#d4321f',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  note: { padding: 12, fontSize: 13 },
});
