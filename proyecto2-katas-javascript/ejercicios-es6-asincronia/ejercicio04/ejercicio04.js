const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const streamers = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

// 4.1 Mayores de 18
const over18 = ages.filter(age => age > 18);

// 4.2 Pares
const evenAges = ages.filter(age => age % 2 === 0);

// 4.3 LoL streamers
const lolPlayers = streamers.filter(s => s.gameMorePlayed === 'League of Legends');

// 4.4 Streamers con 'u'
const uStreamers = streamers.filter(s => s.name.includes('u'));

// 4.5 'Legends' y Mayúsculas si age > 35
const legendsStreamers = streamers
    .filter(s => s.gameMorePlayed.includes('Legends'))
    .map(s => {
        if (s.age > 35) s.gameMorePlayed = s.gameMorePlayed.toUpperCase();
        return s;
    });