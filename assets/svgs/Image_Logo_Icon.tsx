import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';

export const Image_Logo_Icon = () => (
  <Svg
    width="100%"
    height="100%"
    viewBox="0 0 46 47"
    fill="none"
    // xmlns="http://www.w3.org/2000/svg"
  >
    <Rect x="3" y="3.5" width="40" height="40" rx="20" fill="#F2F4F7" />
    <Rect
      x="3"
      y="3.5"
      width="40"
      height="40"
      rx="20"
      stroke="#F9FAFB"
      strokeWidth="6"
    />
    <G clipPath="url(#clip0)">
      <Path
        d="M26.3326 26.8332L22.9992 23.4999M22.9992 23.4999L19.6659 26.8332M22.9992 23.4999V30.9999M29.9909 28.8249C30.8037 28.3818 31.4458 27.6806 31.8158 26.8321C32.1858 25.9835 32.2627 25.0359 32.0344 24.1388C31.8061 23.2417 31.2855 22.4462 30.5548 21.8778C29.8241 21.3094 28.925 21.0005 27.9992 20.9999H26.9492C26.697 20.0243 26.2269 19.1185 25.5742 18.3507C24.9215 17.5829 24.1033 16.9731 23.181 16.5671C22.2587 16.161 21.2564 15.9694 20.2493 16.0065C19.2423 16.0436 18.2568 16.3085 17.3669 16.7813C16.477 17.2541 15.7058 17.9225 15.1114 18.7362C14.517 19.55 14.1148 20.4879 13.9351 21.4794C13.7553 22.4709 13.8027 23.4903 14.0736 24.461C14.3445 25.4316 14.8319 26.3281 15.4992 27.0832"
        stroke="#475467"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0">
        <Rect
          width="20"
          height="20"
          fill="white"
          transform="translate(13 13.5)"
        />
      </ClipPath>
    </Defs>
  </Svg>
);
