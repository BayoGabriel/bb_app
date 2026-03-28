import React from 'react';
import Svg, { Path } from 'react-native-svg';

const Exclamation_Icon = () => (
  <Svg width='100%' height='100%' viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2C17.5 2 22 6.5 22 12C22 17.5 17.5 22 12 22C6.5 22 2 17.5 2 12C2 6.5 6.5 2 12 2Z"
      stroke='#292D32'
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12 16V11"
      stroke='#292D32'
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M11.9961 8H12.0051"
      stroke='#292D32'
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default Exclamation_Icon;
