// Referencias a elementos
const form = document.getElementById('registroForm');
const nombreInput = document.getElementById('nombre');
const feedback = document.getElementById('formFeedback');

document.addEventListener('DOMContentLoaded', () => {
  const nombreGuardado = localStorage.getItem('nombreUsuario');
  if (nombreGuardado) {
    feedback.textContent = `¡Bienvenido de nuevo, ${nombreGuardado}!`;
    feedback.style.color = 'green';
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    feedback.textContent = 'Por favor, completa todos los campos correctamente.';
    feedback.style.color = 'red';
    return;
  }

  const nombre = nombreInput.value.trim();

  localStorage.setItem('nombreUsuario', nombre);

  feedback.textContent = `Gracias por registrarte, ${nombre}!`;
  feedback.style.color = 'green';

  form.reset();
});
