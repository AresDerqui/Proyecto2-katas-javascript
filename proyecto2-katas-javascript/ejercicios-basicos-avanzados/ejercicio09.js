const numbers1 = [1, 2, 3, 4, 5, 45, 37, 58];

function sumNumbers(numberList) {
  let sum = 0;
  for (let num of numberList) {
    sum += num;
  }
  return sum;
}

console.log("Suma total:", sumNumbers(numbers1));