export const get_expiry_time_for_a_min = () => {
  const time = new Date();
  time.setSeconds(time.getSeconds() + 60);
  return time;
};
