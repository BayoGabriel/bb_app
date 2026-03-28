import React from "react";
import Svg, { Circle, Path } from "react-native-svg";

const Instant_Issuance = ({ size = '100%', color = "#344054", background = "#E6EDFD" }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <Circle cx="15" cy="15" r="15" fill={background} />
      <Path
        d="M19.9257 13.9334H17.3507V7.93341C17.3507 6.53341 16.5924 6.25008 15.6674 7.30008L15.0007 8.05841L9.35908 14.4751C8.58408 15.3501 8.90908 16.0667 10.0757 16.0667H12.6507V22.0667C12.6507 23.4667 13.4091 23.7501 14.3341 22.7001L15.0007 21.9417L20.6424 15.5251C21.4174 14.6501 21.0924 13.9334 19.9257 13.9334Z"
        fill={color}
      />
    </Svg>
  );
};

export default Instant_Issuance;
