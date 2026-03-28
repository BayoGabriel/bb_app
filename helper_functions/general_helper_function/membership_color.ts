const membership_color = (level: any) => {
  if (level == 2) return '#CDEFFFFF';
  else if (level == 3) return '#FFF4D8FF';
  else if (level == 4) return '#F0D8FFFF';
  else return '#F9F9F9FF';
};

export default membership_color;
