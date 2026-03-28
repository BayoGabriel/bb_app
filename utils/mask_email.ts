export const mask_email = (
  email?: string,
  visibleStart: number = 4,
  visibleEnd: number = 10
): string => {
  if (!email) return '';

  const start = email.slice(0, visibleStart);
  const end = email.slice(-visibleEnd);

  return `${start}*******${end}`;
};
