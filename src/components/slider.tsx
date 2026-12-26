import { useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';

import { Colors } from '@/constants/theme';

type SliderProps = {
  value: number;
  max: number;
  step: number;
  label: string;
  onChange: (value: number) => void;
};

const THUMB = 14;

export function Slider({ value, max, step, label, onChange }: SliderProps) {
  const [width, setWidth] = useState(0);
  const clamp = (next: number) => Math.min(max, Math.max(0, Math.round(next / step) * step));
  const handleTouch = (event: GestureResponderEvent) => {
    if (width > 0) onChange(clamp((event.nativeEvent.locationX / width) * max));
  };
  const position = (value / max) * width;

  return (
    <View
      testID="slider"
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max, now: value }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(event) =>
        onChange(clamp(value + (event.nativeEvent.actionName === 'increment' ? step : -step)))
      }
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={handleTouch}
      onResponderMove={handleTouch}
      style={styles.touchArea}>
      {/* The children ignore touches so that locationX stays relative to the track. */}
      <View pointerEvents="none" style={styles.track} />
      <View pointerEvents="none" style={[styles.fill, { width: position }]} />
      <View pointerEvents="none" style={[styles.thumb, { left: position - THUMB / 2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  touchArea: { height: 32, justifyContent: 'center' },
  track: { height: 4, borderRadius: 2, backgroundColor: Colors.border },
  fill: { position: 'absolute', height: 4, borderRadius: 2, backgroundColor: Colors.primary },
  thumb: { position: 'absolute', width: THUMB, height: THUMB, borderRadius: THUMB / 2, backgroundColor: Colors.primary },
});
