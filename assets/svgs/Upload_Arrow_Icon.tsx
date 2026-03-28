import { COLORS } from '@/constants/Colors';
import React from 'react';
import Svg, { Path } from 'react-native-svg';

const Upload_Arrow_Icon = ({ color = COLORS.buttonMoreFaintTextColor }) => (
  <Svg
    width="100%"
    height="100%"
    viewBox="0 0 16 17"
    fill="none"
    // xmlns="http://www.w3.org/2000/svg"
  >
    <Path
      opacity="0.4"
      d="M2.33203 15.3438H13.6654"
      stroke={color}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M3.33203 3.01074L12.6654 12.3441"
      stroke={color}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M3.33203 9.85741V3.01074H10.1787"
      stroke={color}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default Upload_Arrow_Icon;
