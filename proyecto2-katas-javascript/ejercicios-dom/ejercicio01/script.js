// 1.1 Botón con la clase .showme
const showMeBtn = document.querySelector('.showme');
console.log(showMeBtn);

// 1.2 h1 con el id #pillado
const pilladoH1 = document.querySelector('#pillado');
console.log(pilladoH1);

// 1.3 Todos los p
const allPs = document.querySelectorAll('p');
console.log(allPs);

// 1.4 Todos los elementos con la clase .pokemon
const allPokemons = document.querySelectorAll('.pokemon');
console.log(allPokemons);

// 1.5 Todos los elementos con el atributo data-function="testMe"
const allTestMe = document.querySelectorAll('[data-function="testMe"]');
console.log(allTestMe);

// 1.6 El 3er personaje con el atributo data-function="testMe"
console.log(allTestMe[2]); // Los arrays empiezan en 0, por eso el 3 es el índice 2