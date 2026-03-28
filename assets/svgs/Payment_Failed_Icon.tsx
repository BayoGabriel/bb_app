import React from 'react';
import Svg, { Path } from 'react-native-svg';

const Payment_Failed_Icon = () => (
  <Svg width='100%' height='100%' viewBox="0 0 24 24" fill="none">
    <Path
      opacity={0.34}
      d="M12 9V14"
      stroke='#FF4D4D'
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M11.9994 21.4103H5.93944C2.46944 21.4103 1.01944 18.9303 2.69944 15.9003L5.81944 10.2803L8.75944 5.00027C10.5394 1.79027 13.4594 1.79027 15.2394 5.00027L18.1794 10.2903L21.2994 15.9103C22.9794 18.9403 21.5194 21.4203 18.0594 21.4203H11.9994V21.4103Z"
      stroke='#FF4D4D'
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      opacity={0.34}
      d="M11.9961 17H12.0051"
      stroke='#FF4D4D'
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default Payment_Failed_Icon;
