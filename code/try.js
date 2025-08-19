let sampleArray =["Tez","Jr","Sr"];
const arrayToPairs = (sampleArray) => {
  return sampleArray.map((value, index) => [index, value]);
};
const arrayPairs = arrayToPairs(sampleArray);
//const arrayPairs = sampleArray.map((value,index) => [index,value]);
console.log(arrayPairs);

let item=['tez','jr','sr','SR'];
let uniqueitem = item.filter((item, index, self)=>
index ===self.findIndex((t) => t.toLowerCase() === item.toLowerCase()
)
);
console.log("Original Array:", item);
console.log("Unique Array (case-insensitive):", uniqueitem);