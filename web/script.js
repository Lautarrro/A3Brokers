// ===== EMAILJS INIT =====
// Reemplazá YOUR_PUBLIC_KEY con tu clave pública de emailjs.com
emailjs.init('nl1NMG8Fvuuc6arOU');

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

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

// ===== FORMULARIO =====
function enviarFormulario() {
  const nombre   = document.getElementById('nombre').value.trim();
  const apellido = document.getElementById('apellido').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const ciudad   = document.getElementById('ciudad').value.trim();
  const email    = document.getElementById('email').value.trim();
  const tipo     = document.getElementById('tipo').value;
  const mensaje  = document.getElementById('mensaje').value.trim();

  if (!nombre || !telefono) {
    mostrarError('Por favor completá al menos tu nombre y teléfono.');
    return;
  }

  if (email && !validarEmail(email)) {
    mostrarError('El email ingresado no parece válido.');
    return;
  }

  const btn = document.querySelector('.btn-form');
  btn.disabled = true;
  btn.textContent = 'Enviando...';

  // Parámetros que se mapean al template de EmailJS
  const templateParams = {
    nombre:    `${nombre} ${apellido}`.trim(),
    telefono:  telefono,
    ciudad:    ciudad || 'No especificada',
    email:     email  || 'No proporcionado',
    tipo:      tipo   || 'No especificado',
    mensaje:   mensaje || 'Sin mensaje adicional',
  };

  // Reemplazá YOUR_SERVICE_ID y YOUR_TEMPLATE_ID con los tuyos de emailjs.com
  emailjs.send('service_xwkkpzw', 'template_3aa84hj', templateParams)
    .then(() => {
      mostrarExito(nombre, tipo, mensaje, ciudad);
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      mostrarError('Hubo un error al enviar. Escribinos directamente por WhatsApp.');
      btn.disabled = false;
      btn.textContent = 'Quiero que me contacten →';
    });
}

function mostrarExito(nombre, tipo, descripcion, ciudad) {
  // Armar mensaje de WhatsApp con los datos del formulario
  const partes = [
    `Hola! Soy *${nombre}* y me interesa una cobertura médica.`,
    tipo       ? `*Tipo de cobertura:* ${tipo}` : null,
    ciudad     ? `*Ciudad:* ${ciudad}` : null,
    descripcion ? `*Descripción:* ${descripcion}` : null,
    `_Consulta enviada desde la web de A3 Brokers._`
  ].filter(Boolean);

  const waMsg = encodeURIComponent(partes.join('\n'));
  const waLink = `https://wa.me/5492216988556?text=${waMsg}`;

  document.getElementById('waSuccessBtn').href = waLink;
  document.getElementById('formContainer').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function mostrarError(msg) {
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
    maxWidth: '300px'
  });
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ===== NAVBAR SCROLL SHADOW =====
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(0,0,0,0.08)' : 'none';
});
