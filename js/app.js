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

/* ===== CHIVATO TEMPORAL DE MEDIDAS Y LÍMITE DE ALTURA ===== */
(() => {
  const badge = document.createElement("div");
  Object.assign(badge.style, {
    position: "fixed",
    bottom: "10px",
    left: "10px",
    zIndex: "99999",
    padding: "6px 12px",
    borderRadius: "10px",
    background: "#4A352F",
    color: "#FFF6F1",
    fontFamily: "monospace",
    fontSize: "12px",
    fontWeight: "bold",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    pointerEvents: "none"
  });
  document.body.appendChild(badge);

  // Línea roja guía que marca el límite de altura del breakpoint actual
  const guideLine = document.createElement("div");
  Object.assign(guideLine.style, {
    position: "fixed",
    left: "0",
    right: "0",
    borderTop: "2px dashed #ff3b5c",
    zIndex: "99998",
    pointerEvents: "none"
  });
  document.body.appendChild(guideLine);

  const updateDebug = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    let label = "DESKTOP GRANDE (>1710w & >900h)";
    let limitH = 900;

    if (w <= 550) {
      label = "MÓVIL (<=550w) - Scroll libre";
      limitH = null;
    } else if (w <= 850) {
      label = "TABLET HAMBURGUESA (550-850w) - Scroll libre";
      limitH = null;
    } else if (w <= 1100 || h <= 650) {
      label = "LAPTOP CHICA (<=1100w / H<=650)";
      limitH = 650;
    } else if (w <= 1400 || h <= 760) {
      label = "LAPTOP ESTÁNDAR (<=1400w / H<=760)";
      limitH = 760;
    } else if (w <= 1710 || h <= 900) {
      label = "MONITOR MEDIANO (<=1710w / H<=900)";
      limitH = 900;
    }

    // Revisa si el contenido del dashboard se está desbordando verticalmente
    const shell = document.querySelector(".dashboard-shell");
    const overflow = shell && limitH && shell.scrollHeight > h + 2;

    badge.textContent = `${w} × ${h}px | ${label}${overflow ? " ⚠️ ¡TE PASASTE DE ALTO!" : ""}`;
    badge.style.background = overflow ? "#d90429" : "#4A352F";

    if (limitH) {
      guideLine.style.display = "block";
      guideLine.style.top = `${limitH}px`;
    } else {
      guideLine.style.display = "none";
    }
  };

  window.addEventListener("resize", updateDebug);
  window.addEventListener("load", updateDebug);
  updateDebug();
})();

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

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");

  if (!navToggle || !navList) return;

  navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = navList.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest('#bento-scroll-btn');
  if (!btn) return;

  const bentoRow = document.querySelector('.bento-col-left');
  if (!bentoRow) return;

  const maxScroll = bentoRow.scrollWidth - bentoRow.clientWidth;
  const atEnd = bentoRow.scrollLeft >= maxScroll - 8;

  bentoRow.scrollTo({
    left: atEnd ? 0 : maxScroll,
    behavior: 'smooth',
  });

  // Cambia la flechita según hacia dónde va
  btn.textContent = atEnd ? '❯' : '❮';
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
  // document.getElementById("proj-media-1").innerHTML = `<span>${data.media1}</span>`;
  //document.getElementById("proj-media-2").innerHTML = `<span>${data.media2}</span>`;
  document.getElementById("proj-heading-b").textContent = data.headingB;
  document.getElementById("proj-sub-b").textContent = data.subB;
  document.getElementById("proj-text-b").textContent = data.textB;
});

document.addEventListener("click", (e) => {
  const prevBtn = e.target.closest("#stack-scroll-prev");
  const nextBtn = e.target.closest("#stack-scroll-next");
  if (!prevBtn && !nextBtn) return;

  const stackButtons = document.getElementById("stack-buttons");
  if (!stackButtons) return;

  const step = Math.max(180, Math.floor(stackButtons.clientWidth * 0.7));
  const atStart = stackButtons.scrollLeft <= 4;
  const maxScroll = stackButtons.scrollWidth - stackButtons.clientWidth;
  const atEnd = stackButtons.scrollLeft >= maxScroll - 4;

  if (nextBtn) {
    if (atEnd) {
      // At right limit → wrap to left limit
      stackButtons.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      stackButtons.scrollBy({ left: step, behavior: "smooth" });
    }
  } else if (prevBtn) {
    if (atStart) {
      // At left limit → wrap to right limit
      stackButtons.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      stackButtons.scrollBy({ left: -step, behavior: "smooth" });
    }
  }
});

const stackData = {
  python: {
    emoji: '🐍',
    title: 'Python',
    sub: 'Procesamiento y Datos',
    role: 'lenguaje principal',
    desc: 'Mi lenguaje principal para ingeniería de datos, automatización de flujos ETL, procesamiento científico y desarrollo de herramientas analíticas modulares. Me enfoco en escribir código limpio, desacoplado y con anotaciones de tipo explícitas que faciliten el mantenimiento, las pruebas y la escalabilidad de cada módulo.',
    usage: 'Funciona como la columna vertebral de Modern Data Pipeline, Auto Insight Dual Analysis Tool y Data Alchemist. Lo utilizo para orquestar desde la lectura adaptativa de archivos masivos y la validación de contratos de datos hasta la limpieza estadística, la serialización de reportes y la exposición de interfaces interactivas.'
  },
  polars: {
    emoji: '🐻‍❄️',
    title: 'Polars',
    sub: 'Procesamiento y Datos',
    role: 'dataframes de alto rendimiento',
    desc: 'Motor de DataFrames columnar escrito en Rust que permite ejecutar transformaciones complejas en paralelo aprovechando todos los núcleos disponibles. Sus modos eager, lazy con optimización de plan lógico y streaming por lotes lo hacen ideal para mover grandes volúmenes sin saturar la memoria RAM.',
    usage: 'En Modern Data Pipeline fue clave para procesar 244 millones de filas en entorno local reduciendo un 30% el tiempo de ejecución y un 45% el pico de memoria frente al baseline. También impulsa todo el motor de filtros dinámicos en Auto Insight y las reglas de limpieza y preprocesamiento en Data Alchemist.'
  },
  pyarrow: {
    emoji: '🏹',
    title: 'PyArrow',
    sub: 'Procesamiento y Datos',
    role: 'memoria y serialización',
    desc: 'Capa de intercambio columnar en memoria con lectura zero-copy que permite inspeccionar esquemas, tipos de datos y metadatos físicos de archivos Parquet y CSV sin necesidad de cargar el dataset completo en RAM, evitando cuellos de botella desde la fase de ingesta.',
    usage: 'Lo integro junto con psutil dentro del motor de decisión de Modern Data Pipeline y en Memory-Aware Data Loader para estimar con precisión la huella de memoria real antes de abrir un archivo, eligiendo automáticamente entre carga directa, lazy o streaming para prevenir apagones.'
  },
  duckdb: {
    emoji: '🦆',
    title: 'DuckDB',
    sub: 'Procesamiento y Datos',
    role: 'motor analítico local',
    desc: 'Base de datos analítica embebida (OLAP) diseñada para ejecutar consultas SQL complejas, agregaciones multidimensionales, joins pesados y funciones de ventana a altísima velocidad directamente sobre archivos locales o tablas externas sin requerir infraestructura de servidor.',
    usage: 'Lo integro como capa analítica local-first en Modern Data Pipeline para consultar y auditar millones de registros ya procesados o conectados con PostgreSQL, permitiendo obtener métricas agregadas y validaciones de negocio al instante desde un entorno ligero.'
  },
  pandas_numpy: {
    emoji: '🐼',
    title: 'Pandas y NumPy',
    sub: 'Procesamiento y Datos',
    role: 'cálculo y compatibilidad',
    desc: 'Librerías fundamentales del ecosistema científico de Python para manipulación tabular clásica, álgebra lineal, operaciones matriciales vectorizadas y puente de compatibilidad con herramientas estadísticas y de visualización.',
    usage: 'Aunque priorizo Polars para la carga pesada, utilizo Pandas y NumPy como capa de interoperabilidad cuando necesito conectar DataFrames ya depurados con estimadores de Scikit-learn, cálculos numéricos específicos o componentes gráficos que requieren arreglos nativos.'
  },
  pydantic: {
    emoji: '🛡️',
    title: 'Pydantic',
    sub: 'Calidad, Validación y Config',
    role: 'tipado estricto',
    desc: 'Framework de validación de datos y parsing de configuraciones basado en anotaciones de tipo estrictas en tiempo de ejecución. Permite definir contratos claros, valores por defecto, restricciones de rango y mensajes de error legibles antes de que corra cualquier lógica de negocio.',
    usage: 'Valido absolutamente todos los archivos de configuración YAML y TOML al arrancar mis pipelines (rutas, umbrales de memoria, reglas de nulos y parámetros de EDA), garantizando que cualquier parámetro mal definido se detecte en milisegundos antes de procesar un solo dato.'
  },
  pandera: {
    emoji: '📐',
    title: 'Pandera',
    sub: 'Calidad, Validación y Config',
    role: 'contratos de datos',
    desc: 'Librería especializada en validación estadística y estructural de DataFrames que permite verificar tipos de columnas, nulabilidad, unicidad, rangos esperados y reglas personalizadas para frenar el data drift en plena ejecución.',
    usage: 'Lo implemento en Modern Data Pipeline como aduana de calidad obligatoria entre la etapa de transformación en Polars y la ingesta hacia PostgreSQL, asegurando que ningún lote corrupto o fuera de esquema contamine la base de datos destino.'
  },
  yaml_toml: {
    emoji: '📝',
    title: 'YAML y TOML',
    sub: 'Calidad, Validación y Config',
    role: 'flujos declarativos',
    desc: 'Formatos de configuración declarativa legibles por humanos que permiten desacoplar por completo las reglas del pipeline, parámetros de limpieza y rutas de entorno respecto al código fuente en Python.',
    usage: 'En Data Alchemist y Modern Data Pipeline uso archivos YAML/TOML para controlar estrategias de imputación de nulos, renombrado de columnas, límites de memoria y modos de ejecución, logrando que cada experimento sea 100% reproducible y fácil de auditar.'
  },
  sklearn: {
    emoji: '🧪',
    title: 'Scikit-learn',
    sub: 'Machine Learning',
    role: 'preprocesamiento y modelado',
    desc: 'Suite estándar de Machine Learning en Python para construir flujos reproducibles de preprocesamiento estadístico, escalado de variables numéricas, codificación de categorías, selección de características y entrenamiento de modelos supervisados.',
    usage: 'Forma parte del núcleo de Data Alchemist para transformar variables tras el diagnóstico de EDA, manejar valores atípicos y dejar los datasets limpios, balanceados y estructurados listos para entrenamiento y evaluación de modelos.'
  },
  xgboost: {
    emoji: '⚡',
    title: 'XGBoost',
    sub: 'Machine Learning',
    role: 'gradient boosting tabular',
    desc: 'Implementación altamente optimizada de Gradient Boosted Decision Trees diseñada para ofrecer velocidad de entrenamiento, manejo nativo de valores faltantes y gran capacidad predictiva sobre datos tabulares estructurados.',
    usage: 'Lo empleo en flujos de modelado predictivo tabular sobre datasets que previamente pasaron por mis etapas de limpieza jerárquica, validación de esquemas y transformación de características con Polars y Scikit-learn.'
  },
  docker: {
    emoji: '🐳',
    title: 'Docker',
    sub: 'Orquestación, Infra y Viz',
    role: 'contenedores reproducibles',
    desc: 'Plataforma de contenerización que empaqueta aplicaciones, dependencias y servicios de datos en entornos aislados e idénticos, eliminando problemas de compatibilidad entre desarrollo local y despliegue.',
    usage: 'Levanto la arquitectura completa de Modern Data Pipeline mediante Docker Compose, orquestando en contenedores separados el motor ETL en Python/Polars, la base relacional PostgreSQL con volúmenes persistentes y la capa de consulta analítica.'
  },
  hydra_prefect_ray: {
    emoji: '⚙️',
    title: 'Hydra, Prefect y Ray',
    sub: 'Orquestación, Infra y Viz',
    role: 'escala y flujos',
    desc: 'Conjunto de herramientas para gestionar configuraciones jerárquicas dinámicas (Hydra), orquestar flujos de trabajo con observabilidad y reintentos (Prefect) y distribuir cómputo paralelo cuando los datos crecen (Ray).',
    usage: 'En Adaptive Data Pipeline utilizo Ray para escalar dinámicamente la carga cuando el volumen rebasa la capacidad cómoda de un solo nodo, mientras Hydra y Prefect permiten modularizar parámetros y coordinar etapas complejas sin fricción.'
  },
  streamlit_plotly: {
    emoji: '📊',
    title: 'Streamlit y Plotly',
    sub: 'Orquestación, Infra y Viz',
    role: 'exploración visual',
    desc: 'Combinación ágil para construir aplicaciones web analíticas en Python con controles reactivos, filtros dinámicos por tipo de columna y visualizaciones interactivas exportables a HTML autónomo.',
    usage: 'Con ellos construí la interfaz interactiva de Auto Insight Dual Analysis Tool, permitiendo cargar cualquier CSV, explorar distribuciones y correlaciones en tiempo real, aplicar agrupaciones al vuelo y descargar reportes completos sin tocar código.'
  },
  postgresql: {
    emoji: '🐘',
    title: 'PostgreSQL',
    sub: 'Orquestación, Infra y Viz',
    role: 'almacenamiento relacional',
    desc: 'Sistema gestor de bases de datos relacionales robusto con soporte ACID, indexación avanzada y modelado estructurado para persistir información confiable lista para consumo analítico o aplicaciones.',
    usage: 'Funciona como repositorio final de ingesta dentro de los contenedores de Modern Data Pipeline, recibiendo únicamente lotes que superaron los contratos de calidad de Pandera para su posterior consulta.'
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

  document.getElementById('stack-title').textContent = `${tech.emoji} ${tech.title}`;
  document.getElementById('stack-sub').textContent = tech.sub;
  document.getElementById('stack-cat').textContent = tech.role;
  document.getElementById('stack-desc').innerHTML = `<span class="detail-tag">✿</span> ${tech.desc}`;
  document.getElementById('stack-usage').innerHTML = `<strong>En mis proyectos:</strong> ${tech.usage}`;
});

// Renderiza la sección inicial al cargar
renderSection('inicio');