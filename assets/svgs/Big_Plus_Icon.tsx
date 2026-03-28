import React from 'react';
import Svg, { G, Circle, Path, Defs } from 'react-native-svg';

export default function IconPlusCircle() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 79 79" fill="none">
      
      <G>
        <Circle cx={39.75} cy={37.0645} r={30} fill="#101828" />
      </G>

      <Path
        d="M30.75 37.0645H48.75"
        stroke="#FFFFFF"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <Path
        d="M39.75 46.0645V28.0645"
        stroke="#FFFFFF"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <Defs />
    </Svg>
  );
}
