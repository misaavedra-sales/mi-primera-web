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

const contactoForm = document.getElementById('contacto-form');
const contactoMensaje = document.getElementById('contacto-mensaje');

contactoForm.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();

  contactoMensaje.classList.remove('mostrar');
  contactoMensaje.textContent = '';

  void contactoMensaje.offsetWidth;

  contactoMensaje.textContent = `¡Gracias, ${nombre}! Tu mensaje fue recibido.`;
  contactoMensaje.classList.add('mostrar');

  contactoForm.reset();
});
