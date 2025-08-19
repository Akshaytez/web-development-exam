// Sample array with duplicates
let items = ["Apple", "Banana", "apple", "Orange", "BANANA", "Mango", "orange"];

// Remove duplicates ignoring case
let uniqueItems = items.filter((item, index, self) =>
  index === self.findIndex(
    (t) => t.toLowerCase() === item.toLowerCase()
  )
);

console.log("Original Array:", items);
console.log("Unique Array (case-insensitive):", uniqueItems);
