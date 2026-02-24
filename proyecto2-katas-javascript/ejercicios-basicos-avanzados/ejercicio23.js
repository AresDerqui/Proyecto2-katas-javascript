const movies1 = [
    { name: "Titan A.E.", durationInMinutes: 130 },
    { name: "Nightmare before Christams", durationInMinutes: 225 },
    { name: "Inception", durationInMinutes: 165 },
    { name: "The Lord of the Rings", durationInMinutes: 967 },
    { name: "Star Wars: A New Hope", durationInMinutes: 214 },
    { name: "Terminator", durationInMinutes: 140 },
    { name: "Spirited Away", durationInMinutes: 80 },
    { name: "The Matrix", durationInMinutes: 136 },
    { name: "Amélie", durationInMinutes: 110 },
    { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
]

const smallMovies = [];
const mediumMovies = [];
const largeMovies = [];

for (let movie of movies1) {
    if (movie.durationInMinutesMinutes < 100) {
        smallMovies.push(movie);
    } else if (movie.durationInMinutes >= 200){
        mediumMovies.push(movie);
    } else {
        largeMovies.push(movie);
    }
}

console.log("Películas pequeñas:", smallMovies);
console.log("Películas medianas:", mediumMovies);
console.log("Películas grandes:", largeMovies);