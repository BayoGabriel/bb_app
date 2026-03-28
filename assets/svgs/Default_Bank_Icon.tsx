import React from "react";
import Svg, { Rect, Path } from "react-native-svg";

const Default_Bank_Icon = ({backgroundColor = "#D8D8DA"}: {backgroundColor?: string}) => {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 20 20"
      fill="none"
    >
      <Rect width="20" height="20" rx="10" fill={backgroundColor} />
      <Path
        d="M15 13.5V15H5V13.5C5 13.225 5.225 13 5.5 13H14.5C14.775 13 15 13.225 15 13.5Z"
        fill="#292D32"
        stroke="#292D32"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M7.5 9.5H6.5V13H7.5V9.5Z" fill="#292D32" />
      <Path d="M9.5 9.5H8.5V13H9.5V9.5Z" fill="#292D32" />
      <Path d="M11.5 9.5H10.5V13H11.5V9.5Z" fill="#292D32" />
      <Path d="M13.5 9.5H12.5V13H13.5V9.5Z" fill="#292D32" />
      <Path
        d="M15.5 15.375H4.5C4.295 15.375 4.125 15.205 4.125 15C4.125 14.795 4.295 14.625 4.5 14.625H15.5C15.705 14.625 15.875 14.795 15.875 15C15.875 15.205 15.705 15.375 15.5 15.375Z"
        fill="#292D32"
      />
      <Path
        d="M14.685 6.87492L10.185 5.07492C10.085 5.03492 9.915 5.03492 9.815 5.07492L5.315 6.87492C5.14 6.94492 5 7.14992 5 7.33992V8.99992C5 9.27492 5.225 9.49992 5.5 9.49992H14.5C14.775 9.49992 15 9.27492 15 8.99992V7.33992C15 7.14992 14.86 6.94492 14.685 6.87492ZM10 8.24992C9.585 8.24992 9.25 7.91492 9.25 7.49992C9.25 7.08492 9.585 6.74992 10 6.74992C10.415 6.74992 10.75 7.08492 10.75 7.49992C10.75 7.91492 10.415 8.24992 10 8.24992Z"
        fill="#292D32"
      />
    </Svg>
  );
};

export default Default_Bank_Icon;
