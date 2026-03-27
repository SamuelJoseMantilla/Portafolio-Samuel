// Datos de ejemplo de proyectos — reemplaza con los tuyos
const projectsData = [
    {
      id:1, title:"App de Tareas", description:"Aplicación SPA ligera para gestionar tareas, filtros y persistencia en localStorage.", tech:["HTML","CSS","JS"], url:"#"
    },
    {
      id:2, title:"Landing Comercial", description:"Landing responsiva con animaciones sutiles y optimización SEO on-page.", tech:["HTML","CSS"], url:"#"
    },
    {
      id:3, title:"Dashboard Analítico", description:"Dashboard con visualizaciones sencillas y carga progresiva de datos.", tech:["HTML","JS"], url:"#"
    },
    {
      id:4, title:"E-commerce UI", description:"Prototipo de interfaz para tienda online con enfoque UX y accesibilidad.", tech:["HTML","CSS","JS"], url:"#"
    }
  ];
  
  const projectsGrid = document.getElementById('projects-grid');
  const loadMoreBtn = document.getElementById('load-more');
  let shown = 0;
  const perPage = 3;
  
  function renderProjects(initial = false){
    const slice = projectsData.slice(shown, shown + perPage);
    slice.forEach(p => {
      const el = document.createElement('article');
      el.className = 'project';
      el.innerHTML = `
        <h4>${escapeHTML(p.title)}</h4>
        <p>${escapeHTML(p.description)}</p>
        <p style="color:var(--muted);font-size:0.85rem">Tecnologías: ${p.tech.join(', ')}</p>
        <a class="btn" href="${p.url}" target="_blank" rel="noopener">Ver</a>
      `;
      projectsGrid.appendChild(el);
    });
    shown += slice.length;
    if(shown >= projectsData.length) loadMoreBtn.style.display = 'none';
  }
  
  function escapeHTML(str){
    return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  }
  
  // Nav toggle (móvil)
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  navToggle.addEventListener('click', () => navList.classList.toggle('show'));
  
  // Inicializar año en el footer
  document.getElementById('year').textContent = new Date().getFullYear();
  
  // Cargar primeros proyectos
  renderProjects(true);
  loadMoreBtn.addEventListener('click', () => renderProjects());
  
  // Formulario: validación simple y simulación de envío
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim()
    };
    if(!data.name || !data.email || !data.message){
      status.textContent = 'Por favor completa todos los campos.';
      return;
    }
    if(!/^\S+@\S+\.\S+$/.test(data.email)){
      status.textContent = 'Email inválido.';
      return;
    }
    status.textContent = 'Enviando...';
    try{
      // Simulación de envío — reemplaza con fetch a tu endpoint si hace falta
      await new Promise(res => setTimeout(res, 900));
      status.textContent = 'Mensaje enviado. Gracias.';
      form.reset();
    }catch(err){
      status.textContent = 'Error al enviar. Intenta más tarde.';
    }
  });
  