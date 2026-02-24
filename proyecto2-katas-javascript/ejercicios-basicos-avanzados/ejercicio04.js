const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];

console.log(aldeanos[3]); // 4.1
aldeanos.push("Cervasio"); // 4.2
aldeanos[0] = "Bambina"; // 4.3
aldeanos.reverse(); // 4.4
// 4.5
const index = aldeanos.indexOf("Narciso");
if(index !== -1) aldeanos.splice(index, 1, "Canela");
// 4.6
console.log(aldeanos[aldeanos.length - 1]);