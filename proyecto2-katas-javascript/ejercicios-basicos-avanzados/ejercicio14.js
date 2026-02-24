const words = [
    "code",
    "repeat",
    "eat",
    "sleep",
    "code",
    "enjoy",
    "sleep",
    "code",
    "enjoy",
    "sleep",
    "code",
];

function repeatCounter(list) {
  let counter = {};
  for (let word of list) {
    if (counter[word]) {
      counter[word]++;
    } else {
      counter[word] = 1;
    }
  }
  return counter;
}

console.log("Repeticiones:", repeatCounter(words));