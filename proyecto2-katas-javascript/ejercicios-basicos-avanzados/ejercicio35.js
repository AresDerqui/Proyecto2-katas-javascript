const mutants = [
  { name: 'Wolverine', power: 'regeneration' }, { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' }, { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' }, { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' }, { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' }, { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(list, powerToSearch) {
  const found = [];
  for (const mutant of list) {
    if (mutant.power === powerToSearch) {
      found.push(mutant.name);
    }
  }
  return found.length > 0 
    ? `Encontrado(s): ${found.join(', ')}` 
    : `No se encontraron mutantes con el poder: ${powerToSearch}`;
}

console.log(findMutantByPower(mutants, 'magnetism'));