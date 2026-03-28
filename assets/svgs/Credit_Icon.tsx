import React from 'react';
import Svg, { Path } from 'react-native-svg';

const Credit_Icon = () => {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Path
        opacity="0.4"
        d="M8.00033 14.666C11.6803 14.666 14.667 11.6793 14.667 7.99935C14.667 4.31935 11.6803 1.33268 8.00033 1.33268C4.32033 1.33268 1.33366 4.31935 1.33366 7.99935"
        stroke="#00B777"
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7.33301 8.66615L1.86634 14.1328"
        stroke="#00B777"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M1.33273 11.446V14.666H4.55273"
        stroke="#00B777"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default Credit_Icon;
