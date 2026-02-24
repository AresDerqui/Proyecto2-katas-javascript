const mixedElements = [
    6,
    1,
    "Marvel",
    1,
    "hamburguesa",
    "10",
    "Prometeo",
    8,
    "Hola Mundo",
];

function averageWord(list) {
  let sum = 0;
  for (let item of list) {
    if (typeof item === 'number') {
      sum += item;
    } else {
      sum += item.length;
    }
  }
  return sum / list.length;
}

console.log("Promedio mezclado:", averageWord(mixedElements));
