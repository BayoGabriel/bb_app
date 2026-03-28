import * as React from 'react';
import Svg, { G, Path, Defs, ClipPath, Rect } from 'react-native-svg';

const Success_Check = () => {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 60 60" fill="none">
      <G clipPath="url(#clip0_11525_11526)">
        <Path
          d="M30 60C46.5685 60 60 46.5685 60 30C60 13.4315 46.5685 0 30 0C13.4315 0 0 13.4315 0 30C0 46.5685 13.4315 60 30 60Z"
          fill="#EEFFDE"
        />
        <Path
          d="M30 54C43.2548 54 54 43.2548 54 30C54 16.7452 43.2548 6 30 6C16.7452 6 6 16.7452 6 30C6 43.2548 16.7452 54 30 54Z"
          fill="#00A91B"
        />
        <Path
          d="M42.7159 22.0762L27.8372 36.9548L21.0742 30.1918"
          stroke="white"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_11525_11526">
          <Rect width="60" height="60" fill="white" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

export default Success_Check;
