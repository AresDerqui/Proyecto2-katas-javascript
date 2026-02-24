const users = [
  { name: "Alberto", favoritesSounds: { waves: { volume: 50 }, rain: { volume: 60 }, firecamp: { volume: 80 } } },
  { name: "Antonio", favoritesSounds: { waves: { volume: 30 }, shower: { volume: 55 }, train: { volume: 60 } } },
  { name: "Santiago", favoritesSounds: { shower: { volume: 50 }, train: { volume: 60 }, firecamp: { volume: 80 } } },
  { name: "Laura", favoritesSounds: { waves: { volume: 67 }, wind: { volume: 35 }, firecamp: { volume: 60 } } }
];

let totalVolume = 0;
let soundCount = 0;

for (const user of users) {
  for (const key in user.favoritesSounds) {
    totalVolume += user.favoritesSounds[key].volume;
    soundCount++;
  }
}

console.log(`Media de volumen: ${totalVolume / soundCount}`);