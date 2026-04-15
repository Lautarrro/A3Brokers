// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Cerrar menú al hacer click afuera
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      closeMobile();
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  });
});

// ===== FORMULARIO → ENVÍO POR EMAIL =====
function enviarFormulario() {
  const nombre   = document.getElementById('nombre').value.trim();
  const apellido = document.getElementById('apellido').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const email    = document.getElementById('email').value.trim();
  const tipo     = document.getElementById('tipo').value;
  const mensaje  = document.getElementById('mensaje').value.trim();

  // Validación básica
  if (!nombre || !telefono) {
    mostrarError('Por favor completá al menos tu nombre y teléfono.');
    return;
  }

  if (email && !validarEmail(email)) {
    mostrarError('El email ingresado no parece válido.');
    return;
  }

  // Armar el cuerpo del email
  const asunto = encodeURIComponent(`Nueva consulta de ${nombre} ${apellido} - A3 Brokers`);
  const cuerpo = encodeURIComponent(
    `Hola, llegó una nueva consulta desde la web:\n\n` +
    `Nombre: ${nombre} ${apellido}\n` +
    `Teléfono/WhatsApp: ${telefono}\n` +
    `Email: ${email || 'No proporcionado'}\n` +
    `Tipo de cobertura: ${tipo || 'No especificado'}\n` +
    `\nMensaje:\n${mensaje || 'Sin mensaje adicional'}`
  );

  // Abrir cliente de email con los datos prellenados
  const mailtoLink = `mailto:a3brokers@gmail.com?subject=${asunto}&body=${cuerpo}`;
  window.location.href = mailtoLink;

  // Mostrar confirmación en la página
  setTimeout(() => {
    document.getElementById('formContainer').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }, 800);
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function mostrarError(msg) {
  // Eliminar toast previo si existe
  const prev = document.getElementById('toast-error');
  if (prev) prev.remove();

  const toast = document.createElement('div');
  toast.id = 'toast-error';
  toast.textContent = msg;
  Object.assign(toast.style, {
    position: 'fixed', bottom: '100px', right: '2rem', zIndex: '9999',
    background: '#ff4444', color: 'white',
    padding: '12px 20px', borderRadius: '12px',
    fontSize: '0.9rem', fontFamily: "'DM Sans', sans-serif",
    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    animation: 'fadeInUp 0.3s ease',
    maxWidth: '300px'
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ===== NAVBAR SCROLL SHADOW =====
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
  } else {
    nav.style.boxShadow = 'none';
  }
});
