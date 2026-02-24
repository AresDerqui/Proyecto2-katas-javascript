const users1 = [
    { name: "Tony", years: 43 },
    { name: "Peter", years: 18 },
    { name: "Natasha", years: 14 },
    { name: "Bruce", years: 32 },
    { name: "Khamala", years: 16 },
];

console.log("Usuarios menores de edad:");
for (let user of users1){
    if (user.years < 18){
        console.log(user.name);
    }
}

console.log("Usuarios mayores de edad:");
for (let user of users1){
    if (user.years >18){
        console.log(user.name);
    }
}
