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

// Renderiza la sección inicial al cargar
renderSection('inicio');