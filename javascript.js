// ── Proyectos de Samuel Mantilla ──────────────────────────────────────────────
const projectsData = [
  {
    id: 1,
    emoji: "📚",
    title: "LMS en JavaScript",
    description: "Sistema de gestión de aprendizaje (Learning Management System) desarrollado con JavaScript puro. Permite gestionar cursos, usuarios y seguimiento de progreso.",
    tech: ["JavaScript", "HTML", "CSS"],
    url: "https://github.com/SamuelJoseMantilla"
  },
  {
    id: 2,
    emoji: "🏫",
    title: "Sistema de Gestión Escolar",
    description: "Aplicación de escritorio desarrollada en Python para la administración completa de un colegio: estudiantes, profesores, calificaciones y reportes.",
    tech: ["Python", "MySQL"],
    url: "https://github.com/SamuelJoseMantilla"
  },
  {
    id: 3,
    emoji: "⌚",
    title: "Página de Relojes",
    description: "Sitio web estático con catálogo visual de relojes, diseño responsive y animaciones CSS. Enfocado en presentación de productos con buena experiencia de usuario.",
    tech: ["HTML", "CSS"],
    url: "https://github.com/SamuelJoseMantilla"
  }
];

// ── Habilidades ───────────────────────────────────────────────────────────────
const skillsData = [
  {
    emoji: "🌐",
    name: "HTML5",
    level: "Avanzado",
    description: "HTML semántico, accesibilidad (ARIA), formularios, estructura de documentos y mejores prácticas de SEO on-page."
  },
  {
    emoji: "🎨",
    name: "CSS3",
    level: "Avanzado",
    description: "Flexbox, Grid, variables CSS, animaciones, diseño responsive mobile-first y componentes reutilizables."
  },
  {
    emoji: "⚡",
    name: "JavaScript",
    level: "Intermedio",
    description: "ES6+, manipulación del DOM, Fetch API, LocalStorage, programación asíncrona y patrones de diseño básicos."
  },
  {
    emoji: "🗄️",
    name: "MySQL",
    level: "Intermedio",
    description: "Diseño de bases de datos relacionales, consultas SQL, joins, procedimientos almacenados y optimización básica."
  },
  {
    emoji: "🐍",
    name: "Python",
    level: "Intermedio",
    description: "Scripting, automatización de tareas, desarrollo de sistemas de gestión y conexión con bases de datos."
  },
  {
    emoji: "🔗",
    name: "n8n",
    level: "Básico",
    description: "Automatización de flujos de trabajo, integración de servicios y APIs sin código para optimizar procesos."
  },
  {
    emoji: "💠",
    name: "C#",
    level: "Básico",
    description: "Fundamentos de programación orientada a objetos, desarrollo de aplicaciones de escritorio básicas."
  },
  {
    emoji: "🔧",
    name: "Git",
    level: "Intermedio",
    description: "Control de versiones, manejo de ramas, flujos de trabajo con GitHub y colaboración en proyectos."
  }
];

// ── Render Proyectos ──────────────────────────────────────────────────────────
const projectsGrid = document.getElementById('projects-grid');
const loadMoreBtn  = document.getElementById('load-more');
let shown   = 0;
const perPage = 3;

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, s =>
    ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[s])
  );
}

function renderProjects() {
  const slice = projectsData.slice(shown, shown + perPage);
  slice.forEach((p, i) => {
    const el = document.createElement('article');
    el.className = 'project reveal';
    el.style.animationDelay = `${i * 0.08}s`;
    el.innerHTML = `
      <div class="project-emoji">${p.emoji}</div>
      <h4>${escapeHTML(p.title)}</h4>
      <p>${escapeHTML(p.description)}</p>
      <div class="project-tags">
        ${p.tech.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('')}
      </div>
      <a class="btn" href="${p.url}" target="_blank" rel="noopener"
         style="margin-top:auto; font-size:0.88rem; padding:0.55rem 1rem">
        Ver en GitHub →
      </a>
    `;
    projectsGrid.appendChild(el);
    // trigger reveal
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')));
  });
  shown += slice.length;
  if (shown >= projectsData.length) loadMoreBtn.style.display = 'none';
}

renderProjects();
loadMoreBtn.addEventListener('click', renderProjects);

// ── Render Skills ─────────────────────────────────────────────────────────────
const skillsGrid  = document.getElementById('skills-grid');
const skillPanel  = document.getElementById('skill-panel');
const skillPanelContent = document.getElementById('skill-panel-content');
let activeSkill   = null;

skillsData.forEach((s, i) => {
  const el = document.createElement('div');
  el.className = 'skill-item reveal';
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-label', `Ver detalles de ${s.name}`);
  el.innerHTML = `
    <span class="skill-emoji">${s.emoji}</span>
    <span class="skill-name">${escapeHTML(s.name)}</span>
    <span class="skill-level">${escapeHTML(s.level)}</span>
  `;

  const activate = () => {
    if (activeSkill) activeSkill.classList.remove('active');
    el.classList.add('active');
    activeSkill = el;

    skillPanelContent.style.opacity = '0';
    setTimeout(() => {
      skillPanelContent.innerHTML = `
        <strong style="color:white;font-family:var(--font-head)">${s.emoji} ${escapeHTML(s.name)}</strong>
        <span style="margin:0 0.5rem;color:rgba(255,255,255,0.2)">·</span>
        <span style="color:var(--accent-2);font-size:0.85rem">${escapeHTML(s.level)}</span>
        <br><span style="color:var(--muted);font-size:0.9rem">${escapeHTML(s.description)}</span>
      `;
      skillPanelContent.style.opacity = '1';
    }, 180);
  };

  el.addEventListener('click', activate);
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });

  skillsGrid.appendChild(el);

  // stagger reveal
  setTimeout(() => {
    el.classList.add('visible');
  }, i * 60 + 300);
});

// ── Scroll reveal ─────────────────────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.card, .interest-card, .reveal').forEach(el => {
  revealObserver.observe(el);
});

// ── Nav toggle ────────────────────────────────────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navList   = document.getElementById('nav-list');

navToggle.addEventListener('click', () => {
  navList.classList.toggle('show');
});

// Cerrar menú al hacer click en enlace
navList.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navList.classList.remove('show'));
});

// ── Año en footer ─────────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Header scroll effect ──────────────────────────────────────────────────────
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.borderBottomColor = window.scrollY > 10
    ? 'rgba(255,255,255,0.07)'
    : 'rgba(255,255,255,0.03)';
}, { passive: true });

// ── Active nav link on scroll ─────────────────────────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-list a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}` ? 'white' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Formulario de contacto ────────────────────────────────────────────────────
const form   = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    name:    form.name.value.trim(),
    email:   form.email.value.trim(),
    message: form.message.value.trim()
  };

  if (!data.name || !data.email || !data.message) {
    status.textContent = '⚠ Por favor completa todos los campos.';
    status.className   = 'form-status error';
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    status.textContent = '⚠ El email no es válido.';
    status.className   = 'form-status error';
    return;
  }

  status.textContent = 'Enviando...';
  status.className   = 'form-status';

  try {
    // Simulación — conecta tu endpoint aquí (Formspree, EmailJS, etc.)
    await new Promise(res => setTimeout(res, 1000));
    status.textContent = '✓ Mensaje enviado. ¡Gracias, te respondo pronto!';
    status.className   = 'form-status success';
    form.reset();
  } catch {
    status.textContent = '✗ Error al enviar. Intenta de nuevo o escríbeme directo al email.';
    status.className   = 'form-status error';
  }
});