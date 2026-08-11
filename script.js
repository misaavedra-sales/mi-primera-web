const boton = document.getElementById('saludar-btn');
const mensaje = document.getElementById('mensaje');

const saludos = [
  '¡Hola! Bienvenido a mi primera web 👋',
  '¡Gracias por pasarte por aquí! ✨',
  '¡Seguimos aprendiendo y creando! 🚀'
];

boton.addEventListener('click', () => {
  const saludo = saludos[Math.floor(Math.random() * saludos.length)];

  mensaje.classList.remove('mostrar');
  mensaje.textContent = '';

  void mensaje.offsetWidth;

  mensaje.textContent = saludo;
  mensaje.classList.add('mostrar');
});
