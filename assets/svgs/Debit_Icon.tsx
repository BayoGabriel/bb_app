import React from 'react';
import Svg, { Path } from 'react-native-svg';

const Debit_Icon = () => (
  <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
    <Path
      opacity={0.4}
      d="M7.99967 1.33398C4.31967 1.33398 1.33301 4.32065 1.33301 8.00065C1.33301 11.6807 4.31967 14.6673 7.99967 14.6673C11.6797 14.6673 14.6663 11.6807 14.6663 8.00065"
      stroke="#F45454"
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.66699 7.33385L14.1337 1.86719"
      stroke="#F75555"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M14.6673 4.55398V1.33398H11.4473"
      stroke="#F75555"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default Debit_Icon;
