const duplicates = [
    "sushi",
    "pizza",
    "burger",
    "potatoe",
    "pasta",
    "ice-cream",
    "pizza",
    "chicken",
    "onion rings",
    "pasta",
    "soda",
];

function removeDuplicates(list) {
  let unique = [];
  for (let item of list) {
    if (!unique.includes(item)) {
      unique.push(item);
    }
  }
  return unique;
}

console.log("Sin duplicados:", removeDuplicates(duplicates));