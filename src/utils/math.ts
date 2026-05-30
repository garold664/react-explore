export const isValidValue = (num: number) => {
  if (isNaN(num)) {
    return false;
  }
  if (num < 0 || num > 100) {
    return false;
  }
  return true;
}