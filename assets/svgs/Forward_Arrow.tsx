import React from "react";
import Svg, { Path } from "react-native-svg";

export default function Forward_Arrow({color= '#080B30'}: {color?: string}) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 24 24" fill="none">
      <Path
        d="M9.00016 19.9201L15.5202 13.4001C16.2902 12.6301 16.2902 11.3701 15.5202 10.6001L9.00016 4.08008"
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}
