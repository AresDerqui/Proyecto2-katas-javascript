// 2.1 Copia de array
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsCopy = [...pointsList];

// 2.2 Copia de objeto
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy};

// 2.3 Combinar arrays
const pointsLis2 = [54,87,99,65,32];
const combinedPoints = [...pointsList, ...pointsLis2];

// 2.4 Fusionar objetos
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']};
const mergedToy = {...toy, ...toyUpdate};

// 2.5 Copia eliminando posición (índice 2: 'amarillo')
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsFiltered = [...colors.slice(0, 2), ...colors.slice(3)];
console.log(colorsFiltered);