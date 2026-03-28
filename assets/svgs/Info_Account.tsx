import Svg, { Path, Rect } from 'react-native-svg';

export const Info_Account = () => (
  <Svg
    width="56"
    height="56"
    viewBox="0 0 56 56"
    fill="none"
    // xmlns="http://www.w3.org/2000/svg"
  >
    <Rect x="4" y="4" width="48" height="48" rx="24" fill="#D3E1FF" />
    <Rect
      x="4"
      y="4"
      width="48"
      height="48"
      rx="24"
      stroke="#E6EDFD"
      stroke-width="8"
    />
    <Path
      d="M28 32V28M28 24H28.01M38 28C38 22.4772 33.5228 18 28 18C22.4772 18 18 22.4772 18 28C18 33.5228 22.4772 38 28 38C33.5228 38 38 33.5228 38 28Z"
      stroke="#264772"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </Svg>
);
