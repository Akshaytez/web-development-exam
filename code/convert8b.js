const sampleArray = ["Apple", "Banana", "Cherry"];

const arrayToPairs = (sampleArray) => {
  return sampleArray.map((value, index) => [index, value]);
};

const arrayPairs = arrayToPairs(sampleArray);

console.log(arrayPairs);
