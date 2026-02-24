// 4.1 Click event
const btn = document.createElement('button');
btn.id = 'btnToClick';
btn.textContent = 'Click me';
document.body.appendChild(btn);

btn.addEventListener('click', (e) => console.log('Evento click:', e));

// 4.2 Focus event
const focusInput = document.querySelector('.focus');
focusInput.addEventListener('focus', (e) => console.log('Valor en focus:', e.target.value));

// 4.3 Input event
const valueInput = document.querySelector('.value');
valueInput.addEventListener('input', (e) => console.log('Valor en input:', e.target.value));