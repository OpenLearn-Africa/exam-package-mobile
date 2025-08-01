export const capitalizeFirstLetter = (value: string) => {
  if (value) {
    return String(value).charAt(0).toUpperCase() + String(value).slice(1);
  }

  return '';
};
