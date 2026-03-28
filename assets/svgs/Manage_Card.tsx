import React from "react";
import { Svg, Rect, Circle, Path } from "react-native-svg";

const Manage_Card: React.FC<{ color?: string; size?: number | string }> = ({
  color = "#080B30",
  size = "100%",
}) => (
  <Svg width={size} height={size} viewBox="0 0 60 60" fill="none">
    <Rect width="60" height="60" rx="18" fill="white" />
    <Rect x="9" y="9" width="42" height="42" rx="14" fill="#F7F7F7" />
    <Circle
      cx="29.9998"
      cy="30.0001"
      r="9.00375"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <Path
      d="M31.1484 24.998C32.3681 26.3761 33.0289 28.1601 33.0012 30.0001C33.0289 31.8402 32.3681 33.6242 31.1484 35.0022"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <Path
      d="M29.1094 26.6658C29.8521 27.6164 30.2446 28.794 30.2208 30.0002C30.2446 31.2063 29.8521 32.3839 29.1094 33.3345"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <Path
      d="M26.9975 28.3325C27.7391 29.3206 27.7391 30.6798 26.9975 31.6679"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </Svg>
);

export default Manage_Card;
