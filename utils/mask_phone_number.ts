export const mask_phone_number = (phoneNumber?: string) => {
  if (!phoneNumber) return '*******';
  return `0${phoneNumber.slice(3, 6)}****${phoneNumber.slice(-3)}`;
};

export const mask_email_string = (email?: string) => {
  if (!email) return '*******';
  return `${email.slice(0, 3)}****${email.slice(-3)}`;
};
