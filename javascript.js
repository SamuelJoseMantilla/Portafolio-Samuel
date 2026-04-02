// ── Skills interactivos ───────────────────────────────────────────────────────
var skillItems = document.querySelectorAll('.skill-item');
var panelContent = document.getElementById('skill-panel-content');
var activeSkill = null;

skillItems.forEach(function(el) {
  el.addEventListener('click', function() {
    var name  = el.querySelector('.skill-name').textContent;
    var emoji = el.querySelector('.skill-emoji').textContent;
    var level = el.dataset.level;
    var desc  = el.dataset.desc;

    if (activeSkill) activeSkill.classList.remove('active');
    el.classList.add('active');
    activeSkill = el;

    panelContent.style.opacity = '0';
    setTimeout(function() {
      panelContent.innerHTML =
        '<strong style="color:white">' + emoji + ' ' + name + '</strong>' +
        '<span style="margin:0 0.5rem;color:rgba(255,255,255,0.2)">·</span>' +
        '<span style="color:#06b6d4;font-size:0.85rem">' + level + '</span>' +
        '<br><span style="color:#7a90ad;font-size:0.9rem;line-height:1.6">' + desc + '</span>';
      panelContent.style.opacity = '1';
    }, 150);
  });

  el.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.click();
    }
  });
});

// Reveal manejado por CSS puro - no JS needed

// ── Nav toggle ────────────────────────────────────────────────────────────────
var navToggle = document.getElementById('nav-toggle');
var navList   = document.getElementById('nav-list');

navToggle.addEventListener('click', function() {
  navList.classList.toggle('show');
});

navList.querySelectorAll('a').forEach(function(a) {
  a.addEventListener('click', function() { navList.classList.remove('show'); });
});

// ── Año footer ────────────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Header sombra al scroll ───────────────────────────────────────────────────
var header = document.querySelector('.site-header');
window.addEventListener('scroll', function() {
  if (window.scrollY > 10) {
    header.style.borderBottomColor = 'rgba(255,255,255,0.08)';
  } else {
    header.style.borderBottomColor = 'rgba(255,255,255,0.03)';
  }
}, { passive: true });

// ── Formulario contacto ───────────────────────────────────────────────────────
var form   = document.getElementById('contact-form');
var status = document.getElementById('form-status');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  var name    = form.name.value.trim();
  var email   = form.email.value.trim();
  var message = form.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = '⚠ Por favor completa todos los campos.';
    status.className   = 'form-status error';
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    status.textContent = '⚠ El email no es válido.';
    status.className   = 'form-status error';
    return;
  }

  status.textContent = 'Enviando...';
  status.className   = 'form-status';

  // Simulación — reemplaza con Formspree: action="https://formspree.io/f/TU_ID"
  setTimeout(function() {
    status.textContent = '✓ Mensaje enviado. ¡Gracias, te respondo pronto!';
    status.className   = 'form-status success';
    form.reset();
  }, 1000);
});