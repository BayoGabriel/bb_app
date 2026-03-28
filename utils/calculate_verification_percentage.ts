type Verifications = Record<string, boolean>;

export function calculate_verification_percentage(
  verifications: Verifications
): number {
  const values = Object.values(verifications);

  if (values.length === 0) return 0;

  const completed = values.filter(Boolean).length;

  return Math.round((completed / values.length) * 100);
}
