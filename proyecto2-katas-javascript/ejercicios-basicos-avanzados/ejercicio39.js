const counts = {};

for (const user of users) {
  for (const soundName in user.favoritesSounds) {
    if (counts[soundName]) {
      counts[soundName]++;
    } else {
      counts[soundName] = 1;
    }
  }
}

console.log(counts);