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

const PROJECTS_DATA = {
  p1: {
    title: "Modern Data Pipeline",
    subtitle: "Pipeline ETL local-first que procesa desde 1M hasta 244M de filas eligiendo automáticamente la estrategia de carga según la RAM disponible.",
    status: "status: LIVE",
    stack: "stack: Python • Polars • DuckDB • Docker • Pydantic • Pandera",
    emoji: "🏭",
    m1Label: "-30% tiempo (244M)",
    m1Val: "11:28 vs 15:00m",
    m2Label: "-45% memoria",
    m2Val: "521 vs 951 MB",
    github: "https://github.com/sm7ss/modern-data-pipeline",
    demo: "https://github.com/sm7ss/modern-data-pipeline#-key-achievements-real-metrics",
    demoText: "Métricas",
    docs: "https://github.com/sm7ss/modern-data-pipeline#-system-architecture",
    headingA: "El Reto",
    subA: "contexto",
    textA: "Procesar 244 millones de filas en entorno 100% local con RAM limitada (8–9 GB disponibles de ~15 GB), manteniendo consistencia de esquemas y evitando colapsos o apagones por saturación de memoria.",
    media1: "Flujo: Config → Decision Engine → Polars/Pandera → Postgres/DuckDB",
    media2: "Comparativa de tiempos y memoria en 244M de filas",
    headingB: "Arquitectura",
    subB: "resultados",
    textB: "Configuración tipada en YAML/TOML validada con Pydantic, estimación de memoria con metadatos PyArrow/psutil, motor de decisión (eager, lazy o streaming), validación de esquema con Pandera, ingesta a PostgreSQL y capa analítica con DuckDB en contenedores Docker."
  },
  p2: {
    title: "Auto Insight Dual Analysis Tool",
    subtitle: "Herramienta dual con análisis exploratorio automatizado y dashboard interactivo en Streamlit para explorar CSVs sin fricción.",
    status: "status: LIVE",
    stack: "stack: Python • Polars • Streamlit • Plotly • Pydantic",
    emoji: "📊",
    m1Label: "Análisis dual",
    m1Val: "2 modos",
    m2Label: "Salidas auto",
    m2Val: "4 reportes",
    github: "https://github.com/sm7ss/auto-insight-dual-analysis-tool",
    demo: "https://prism-77em.onrender.com",
    demoText: "Demo",
    docs: "https://github.com/sm7ss/auto-insight-dual-analysis-tool#-cómo-piensa-dataanalysis",
    headingA: "El Reto",
    subA: "contexto",
    textA: "Acelerar la exploración inicial de datasets sin repetir filtros manuales ni depender de gráficos estáticos, adaptando operaciones y visualizaciones al tipo de cada columna (numérica o categórica).",
    media1: "Panel interactivo de filtros dinámicos y agrupaciones en Streamlit",
    media2: "Estructura de reportes HTML, JSON y consola generados",
    headingB: "Arquitectura",
    subB: "resultados",
    textB: "Configuraciones validadas con Pydantic, procesamiento en memoria con Polars, detección automática de distribuciones, outliers, correlaciones y categorías, junto con una app en Streamlit + Plotly con filtros dinámicos, agrupaciones y exportables en HTML/JSON."
  },
  p3: {
    title: "Data Alchemist",
    subtitle: "Plataforma modular en desarrollo para automatizar EDA, limpieza inteligente y preprocesamiento de datos para ML mediante configuraciones YAML.",
    status: "status: WIP",
    stack: "stack: Python • Polars • Scikit-learn • Pydantic • YAML/TOML",
    emoji: "🧪",
    m1Label: "EDA + Limpieza + Prep",
    m1Val: "3 fases listas",
    m2Label: "Reportes JSON/TXT",
    m2Val: "100% trazable",
    github: "https://github.com/sm7ss/DataAlchemist",
    demo: "https://github.com/sm7ss/DataAlchemist#-project-status",
    demoText: "Roadmap",
    docs: "https://github.com/sm7ss/DataAlchemist#-project-structure",
    headingA: "El Reto",
    subA: "contexto",
    textA: "Conectar el diagnóstico estadístico de un dataset (nulos, asimetrías, outliers y altas correlaciones) con reglas de limpieza y transformación reproducibles sin perder trazabilidad ni saturar la memoria.",
    media1: "Flujo: Config → EDA → JSON/TXT → Preprocessing → DataFrame limpio",
    media2: "Estructura modular de src/ y reglas configurables en YAML",
    headingB: "Arquitectura",
    subB: "resultados",
    textB: "Orquestadores separados para validación (Pydantic), EDA, limpieza (nulos por porcentaje, duplicados, tipos, renombrado) y preprocesamiento en Polars (transformaciones, outliers, muestreo y unión de variables correlacionadas), exportando reportes JSON/TXT y preparando el módulo de modelado con Scikit-learn."
  },
  more: {
    title: "Otros Experimentos & Utilidades",
    subtitle: "Módulos independientes nacidos para resolver cuellos de botella de memoria, auto-escalado y limpieza jerárquica.",
    status: "status: LAB",
    stack: "stack: Python • Polars • Ray • Pydantic • YAML",
    emoji: "🧹",
    m1Label: "Repos extra",
    m1Val: "3 herramientas",
    m2Label: "Enfoque",
    m2Val: "Local-first",
    github: "https://github.com/sm7ss",
    demo: "https://github.com/sm7ss?tab=repositories",
    demoText: "Repos",
    docs: "https://github.com/sm7ss/sm7ss",
    headingA: "Adaptive & Memory-Aware",
    subA: "rendimiento",
    textA: "Adaptive Data Pipeline: auto-escalado dinámico entre Polars Eager, Lazy y Ray Distributed según carga. Memory-Aware Data Loader: inspecciona archivos antes de cargarlos para prevenir errores OOM con margen configurable.",
    media1: "adaptive-data-pipeline • memory-aware-data-loader",
    media2: "data-cleaning-pipeline • manejo jerárquico de nulos",
    headingB: "Data Cleaning Pipeline",
    subB: "calidad",
    textB: "Pipeline automatizado de limpieza con manejo jerárquico de valores nulos, estandarización de esquemas y reglas declarativas reutilizables para preparar datasets antes de análisis o modelado."
  }
};

document.addEventListener("click", (e) => {
  const tab = e.target.closest(".proyecto-tab");
  if (!tab) return;

  const key = tab.dataset.project;
  const data = PROJECTS_DATA[key];
  if (!data) return;

  document.querySelectorAll(".proyecto-tab").forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");

  document.getElementById("proj-title").textContent = data.title;
  document.getElementById("proj-subtitle").textContent = data.subtitle;
  document.getElementById("proj-status").textContent = data.status;
  document.getElementById("proj-stack").textContent = data.stack;
  document.getElementById("proj-emoji").textContent = data.emoji;
  document.getElementById("proj-m1-label").textContent = data.m1Label;
  document.getElementById("proj-m1-val").textContent = data.m1Val;
  document.getElementById("proj-m2-label").textContent = data.m2Label;
  document.getElementById("proj-m2-val").textContent = data.m2Val;

  document.getElementById("proj-btn-github").href = data.github;
  document.getElementById("proj-btn-demo").href = data.demo;
  document.getElementById("proj-btn-demo-text").textContent = data.demoText;
  document.getElementById("proj-btn-docs").href = data.docs;

  document.getElementById("proj-heading-a").textContent = data.headingA;
  document.getElementById("proj-sub-a").textContent = data.subA;
  document.getElementById("proj-text-a").textContent = data.textA;
  document.getElementById("proj-media-1").innerHTML = `<span>${data.media1}</span>`;
  document.getElementById("proj-media-2").innerHTML = `<span>${data.media2}</span>`;
  document.getElementById("proj-heading-b").textContent = data.headingB;
  document.getElementById("proj-sub-b").textContent = data.subB;
  document.getElementById("proj-text-b").textContent = data.textB;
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