// 3.1 Lista de países
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ulCountries = document.createElement('ul');
countries.forEach(country => {
    const li = document.createElement('li');
    li.textContent = country;
    ulCountries.appendChild(li);
});
document.body.appendChild(ulCountries);

// 3.2 Eliminar .fn-remove-me
const toRemove = document.querySelector('.fn-remove-me');
if(toRemove) toRemove.remove();

// 3.3 Lista de coches en el div específico
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const printHereDiv = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement('ul');
cars.forEach(car => {
    const li = document.createElement('li');
    li.textContent = car;
    ulCars.appendChild(li);
});
printHereDiv.appendChild(ulCars);

// 3.4, 3.5 y 3.6: Divs con imágenes y botones de borrado
const countriesData = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

countriesData.forEach((item) => {
    const div = document.createElement('div');
    div.classList.add('country-item'); // Clase para identificarlos
    div.innerHTML = `
        <h4>${item.title}</h4>
        <img src="${item.imgUrl}" alt="${item.title}">
    `;
    
    // 3.6 Botón para borrar este elemento específico
    const btnDeleteThis = document.createElement('button');
    btnDeleteThis.textContent = 'Borrar este elemento';
    btnDeleteThis.onclick = () => div.remove();
    
    div.appendChild(btnDeleteThis);
    document.body.appendChild(div);
});

// 3.5 Botón que elimine el último div
const btnDeleteLast = document.createElement('button');
btnDeleteLast.textContent = 'Eliminar último div';
btnDeleteLast.onclick = () => {
    const allCountryDivs = document.querySelectorAll('.country-item');
    if(allCountryDivs.length > 0) {
        allCountryDivs[allCountryDivs.length - 1].remove();
    }
};
document.body.appendChild(btnDeleteLast);