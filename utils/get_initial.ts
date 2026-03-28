export function get_initials(name = '') {
  return name
    .trim()
    .split(/\s+/) // split by spaces
    .map((word) => word[0]?.toUpperCase() || '')
    .join('')
    .slice(0, 2); // limit to 2 characters
}

export const slice_data = (value: string) => {
  if (value?.length > 17) {
    const data = `${value?.slice(0, 17)}...`;

    return data;
  }

  return value;
};
