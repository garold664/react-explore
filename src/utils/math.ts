export const isValidValue = (num: number) => {
  if (isNaN(num)) {
    return false;
  }
  if (num < 0 || num > 100) {
    return false;
  }
  return true;
};

export const range = (start: number, end: number) => {
  return [...Array(end - start).keys()].map((el) => el + start);
};
