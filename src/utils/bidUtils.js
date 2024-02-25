// For an array of json objects, find the value with the matching key
export function findVal(array, key) {
  const foundObj = array.find(obj => Object.keys(obj)[0] === key);
  return foundObj ? foundObj[key] : null;
};

export function getCurrency(value) {
  const USDollar = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  return USDollar.format(value)
}