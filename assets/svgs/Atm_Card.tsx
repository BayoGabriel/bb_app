import React from "react";
import { Svg, Rect, Path } from "react-native-svg";

const Atm_Card: React.FC<{ color?: string; size?: number | string }> = ({
  color = "#080B30",
  size = "100%",
}) => (
  <Svg width={size} height={size} viewBox="0 0 60 60" fill="none">
    <Rect width="60" height="60" rx="18" fill="white" />
    <Rect x="9" y="9" width="42" height="42" rx="14" fill="#F7F7F7" />
    <Path
      d="M21 28H39M25 33H25.01M29 33H31M24 23H36C37.6569 23 39 24.3431 39 26V34C39 35.6569 37.6569 37 36 37H24C22.3431 37 21 35.6569 21 34V26C21 24.3431 22.3431 23 24 23Z"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

export default Atm_Card;
