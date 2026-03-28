import { COLORS } from '@/constants/Colors';
import {
  Canvas,
  DiffRect,
  rect,
  RoundedRect,
  rrect,
} from '@shopify/react-native-skia';
import { Dimensions, Platform, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

const innerDimension = Platform.OS === 'android' ? 280 : 290;

const innerStiCirDimension = Platform.OS === 'android' ? 290 : 320;

const outer = rrect(rect(0, 0, width, height), 0, 0);

const innerX = width / 2 - innerDimension / 2;
const innerY = height / 2 - innerDimension / 1.2;

const inner = rrect(
  rect(innerX, innerY, innerDimension, innerDimension),
  50,
  50
);

const rect_divider = Platform.OS === 'android' ? 0.95 : 0.85;

const rect_divident = Platform.OS === 'android' ? 1.45 : 1.65;

const innerRectX = width / 2 - innerDimension / 2;
const innerRectY = height / 2 - innerDimension / rect_divider;

const innerInnerDimension = innerDimension * rect_divident;

const inner_rect = rrect(
  rect(innerRectX, innerRectY, innerDimension, innerInnerDimension),
  50,
  50
);

const innerCirX = width / 2 - innerStiCirDimension / 2;
const innerCirY = height / 2 - innerStiCirDimension / 1.1;

const innerCirDimension = innerStiCirDimension * 1;

const inner_cir = rrect(
  rect(innerCirX, innerCirY, innerStiCirDimension, innerCirDimension),
  200,
  200
);

export const Overlay = () => {
  return (
    <Canvas
      style={[
        Platform.OS === 'android' ? { flex: 1 } : StyleSheet.absoluteFillObject,
      ]}
    >
      <DiffRect
        inner={inner}
        outer={outer}
        color="black"
        opacity={0.8}
        blendMode={'overlay'}
      />

      <RoundedRect
        x={innerX}
        y={innerY}
        width={innerDimension}
        height={innerDimension}
        r={50}
        color="white"
        style="stroke"
        strokeWidth={1} // or any thickness you want
      />
    </Canvas>
  );
};

export const Overlay_Rectangle = () => {
  return (
    <Canvas
      style={[
        Platform.OS === 'android' ? { flex: 1 } : StyleSheet.absoluteFillObject,
      ]}
    >
      <DiffRect
        inner={inner_rect}
        outer={outer}
        color={COLORS.black}
        opacity={0.8}
        blendMode={'darken'}
      />

      <RoundedRect
        x={innerRectX}
        y={innerRectY}
        width={innerDimension}
        height={innerInnerDimension}
        r={50}
        color="white"
        style="stroke"
        strokeWidth={1}
      />
    </Canvas>
  );
};

export const Overlay_Circle = () => {
  return (
    <Canvas
      style={[
        Platform?.OS === 'android'
          ? { flex: 1 }
          : StyleSheet?.absoluteFillObject,
      ]}
    >
      <DiffRect
        inner={inner_cir}
        outer={outer}
        color={COLORS.black}
        opacity={0.8}
        blendMode={'darken'}
      />

      <RoundedRect
        x={innerCirX}
        y={innerCirY}
        width={innerStiCirDimension}
        height={innerCirDimension}
        r={200}
        color="white"
        style="stroke"
        strokeWidth={1}
      />
    </Canvas>
  );
};
