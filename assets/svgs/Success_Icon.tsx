import Svg, { Circle, Path } from 'react-native-svg';

export const Success_Icon = () => (
  <Svg
    width="100"
    height="100"
    viewBox="0 0 100 100"
    fill="none"
    // xmlns="http://www.w3.org/2000/svg"
  >
    <Circle cx="50" cy="50" r="50" fill="#DCFFC7CC" />
    <Circle cx="50" cy="50" r="40" fill="#191D28" />
    <Path
      d="M71.1905 36.793L46.3928 61.5907L35.1211 50.319"
      stroke="white"
      stroke-width="6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
