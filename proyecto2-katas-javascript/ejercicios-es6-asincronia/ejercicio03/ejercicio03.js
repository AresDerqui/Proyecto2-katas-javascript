// 3.1 Obtener nombres
const users = [{id: 1, name: 'Abel'}, {id:2, name: 'Julia'}, {id:3, name: 'Pedro'}, {id:4, name: 'Amanda'}];
const names = users.map(user => user.name);

// 3.2 Cambiar nombres con 'A'
const checkAnacleto = users.map(user => user.name.startsWith('A') ? 'Anacleto' : user.name);

// 3.3 Ciudades visitadas
const cities = [{isVisited:true, name: 'Tokyo'}, {isVisited:false, name: 'Madagascar'}, {isVisited:true, name: 'Amsterdam'}, {isVisited:false, name: 'Seul'}];
const cityStatus = cities.map(city => city.isVisited ? `${city.name} (Visitado)` : city.name);