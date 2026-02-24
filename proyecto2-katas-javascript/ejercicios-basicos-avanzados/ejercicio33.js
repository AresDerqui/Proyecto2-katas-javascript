const capitals = {
  Spain: 'Madrid', France: 'Paris', Italy: 'Rome', Germany: 'Berlin',
  Portugal: 'Lisbon', Poland: 'Warsaw', Greece: 'Athens', Austria: 'Vienna',
  Hungary: 'Budapest', Ireland: 'Dublin'
};

function getCapital(country) {
  if (capitals[country]) {
    return `La capital de ${country} es ${capitals[country]}`;
  } else {
    return `El país ${country} no está en nuestra base de datos.`;
  }
}

console.log(getCapital('Spain'));
console.log(getCapital('Japan'));