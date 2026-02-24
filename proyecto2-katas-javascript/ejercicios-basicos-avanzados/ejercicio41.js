function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

console.log(`Tirada 6 caras: ${rollDice(6)}`);
console.log(`Tirada 12 caras: ${rollDice(12)}`);