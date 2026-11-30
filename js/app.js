const navItems = document.querySelectorAll('.nav-item');
const mainCanvas = document.getElementById('main-canvas');

async function loadSectionHTML(sectionKey) {
  const response = await fetch(`sections/${sectionKey}.html`);
  if (!response.ok) {
    throw new Error(`No se pudo cargar sections/${sectionKey}.html`);
  }
  return await response.text();
}

async function renderSection(sectionKey) {
  try {
    mainCanvas.innerHTML = await loadSectionHTML(sectionKey);
  } catch (err) {
    mainCanvas.innerHTML = `<p>Error cargando ${sectionKey}.</p>`;
  }
}

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    navItems.forEach((btn) => btn.classList.remove('active'));
    item.classList.add('active');

    const sectionKey = item.dataset.section;
    renderSection(sectionKey);
  });
});

// Cambio de pestañas dentro de la sección Proyectos
mainCanvas.addEventListener('click', (e) => {
  const tab = e.target.closest('.proyecto-tab');
  if (!tab) return;

  const allTabs = mainCanvas.querySelectorAll('.proyecto-tab');
  allTabs.forEach((btn) => btn.classList.remove('active'));
  tab.classList.add('active');

  // Aquí luego llamaremos a la función que cambia el contenido de cada proyecto
  const projectKey = tab.dataset.project;
  console.log('Proyecto seleccionado:', projectKey);
});

//AQUI VA STACK
// Datos de cada tecnología para la sección Stack
const stackData = {
  python: {
    title: 'Python',
    sub: 'lenguaje principal • automatización y datos',
    desc: 'Mi herramienta base para ingeniería de datos, scripts de automatización y análisis exploratorio con tipado explícito.',
    usage: 'Lo uso para construir pipelines modulares, validar esquemas con Pydantic y orquestar flujos de ingesta.'
  },
  polars: {
    title: 'Polars',
    sub: 'dataframes de alto rendimiento',
    desc: 'Mi librería favorita para transformar grandes volúmenes de datos de forma rápida y eficiente usando LazyFrames.',
    usage: 'Lo aplico en proyectos de limpieza de datos, feature engineering y análisis exploratorio pesado.'
  },
  sql: {
    title: 'SQL & DuckDB',
    sub: 'consultas analíticas y modelado',
    desc: 'Consultas analíticas avanzadas con CTEs encadenados y funciones de ventana directamente sobre archivos locales o bases de datos.',
    usage: 'Lo uso para métricas de negocio, agregaciones complejas y exploración rápida de datasets en Parquet/CSV.'
  },
  docker: {
    title: 'Docker',
    sub: 'contenedores e infraestructura reproducible',
    desc: 'Empaquetado de entornos y servicios para que todo corra igual en cualquier máquina sin peleas de dependencias.',
    usage: 'Levanto stacks completos con docker-compose incluyendo bases de datos, streaming y herramientas de observabilidad.'
  }
};

// Cambio dinámico al hacer clic en una herramienta del Stack
mainCanvas.addEventListener('click', (e) => {
  const pill = e.target.closest('.stack-pill');
  if (!pill) return;

  const allPills = mainCanvas.querySelectorAll('.stack-pill');
  allPills.forEach((btn) => btn.classList.remove('active'));
  pill.classList.add('active');

  const tech = stackData[pill.dataset.tech];
  if (!tech) return;

  document.getElementById('stack-title').textContent = tech.title;
  document.getElementById('stack-sub').textContent = tech.sub;
  document.getElementById('stack-desc').innerHTML = `<span class="detail-tag">✿</span> ${tech.desc}`;
  document.getElementById('stack-usage').innerHTML = `<strong>En mis proyectos:</strong> ${tech.usage}`;
});

// Renderiza la sección inicial al cargar
renderSection('inicio');