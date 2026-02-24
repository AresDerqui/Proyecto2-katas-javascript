// 2.1 Insertar un div vacío
const emptyDiv = document.createElement('div');
document.body.appendChild(emptyDiv);

// 2.2 Insertar un div con una p dentro
const divWithP = document.createElement('div');
const pInside = document.createElement('p');
divWithP.appendChild(pInside);
document.body.appendChild(divWithP);

// 2.3 Insertar un div con 6 p usando un loop
const divWithSixPs = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const p = document.createElement('p');
    divWithSixPs.appendChild(p);
}
document.body.appendChild(divWithSixPs);

// 2.4 P con el texto 'Soy dinámico!'
const dynamicP = document.createElement('p');
dynamicP.textContent = 'Soy dinámico!';
document.body.appendChild(dynamicP);

// 2.5 Insertar texto en h2 con clase .fn-insert-here
const h2Insert = document.querySelector('h2.fn-insert-here');
h2Insert.textContent = 'Wubba Lubba dub dub';

// 2.6 Lista ul > li con el array apps
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ulApps = document.createElement('ul');
apps.forEach(app => {
    const li = document.createElement('li');
    li.textContent = app;
    ulApps.appendChild(li);
});
document.body.appendChild(ulApps);

// 2.7 Eliminar todos los nodos con la clase .fn-remove-me
const elementsToRemove = document.querySelectorAll('.fn-remove-me');
elementsToRemove.forEach(el => el.remove());

// 2.8 Insertar p 'Voy en medio!' entre los dos div (asumiendo los del HTML base)
const allDivs = document.querySelectorAll('div');
const middleP = document.createElement('p');
middleP.textContent = 'Voy en medio!';
// Insertar antes del segundo div
if(allDivs.length >= 2) {
    document.body.insertBefore(middleP, allDivs[1]);
}

// 2.9 Insertar p 'Voy dentro!' en todos los .fn-insert-here
const insertHereDivs = document.querySelectorAll('div.fn-insert-here');
insertHereDivs.forEach(div => {
    const pInside = document.createElement('p');
    pInside.textContent = 'Voy dentro!';
    div.appendChild(pInside);
});