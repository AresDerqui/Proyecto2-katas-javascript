const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// 1. Seleccionar el contenedor donde irán los álbumes
const container = document.querySelector('#album-container');

// 2. Crear el elemento UL (la lista)
const ul = document.createElement('ul');

// 3. Recorrer el array para crear los LI
albums.forEach(album => {
    const li = document.createElement('li');
    li.textContent = album;
    ul.appendChild(li); // Metemos el li dentro del ul
});

// 4. Meter la lista completa en el main del HTML
container.appendChild(ul);