import React from 'react';
import Svg, { Path } from 'react-native-svg';

const ClockIcon = ({ width = '100%', height = '100%', stroke = '#000', ...props }) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <Path
        d="M9.1632 8.85503L7.35487 7.77586C7.03987 7.58919 6.7832 7.14003 6.7832 6.77253V4.38086"
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <Path
        d="M2.33268 3.50033C1.60352 4.47449 1.16602 5.68783 1.16602 7.00033C1.16602 10.2203 3.77935 12.8337 6.99935 12.8337C10.2193 12.8337 12.8327 10.2203 12.8327 7.00033C12.8327 3.78033 10.2193 1.16699 6.99935 1.16699C6.16518 1.16699 5.36602 1.34199 4.64852 1.66283"
        stroke={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default ClockIcon;
