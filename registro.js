const REGISTRO_STORAGE_KEY = 'vr_taller_registros';

function getRegistros() {
  try {
    return JSON.parse(localStorage.getItem(REGISTRO_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveRegistros(registros) {
  localStorage.setItem(REGISTRO_STORAGE_KEY, JSON.stringify(registros));
}

function formatStudentName(item) {
  return `${item.nombres} ${item.apellidos}`.trim();
}

function updateStats(registros) {
  const totalRegistros = document.getElementById('totalRegistros');
  const totalVisores = document.getElementById('totalVisores');
  const ultimaActividad = document.getElementById('ultimaActividad');
  if (!totalRegistros || !totalVisores || !ultimaActividad) return;

  totalRegistros.textContent = registros.length;
  totalVisores.textContent = new Set(registros.map(item => item.metaquest)).size;
  ultimaActividad.textContent = registros.length ? registros[0].actividad : '—';
}

function renderTabla(registrosFiltrados = null) {
  const registros = registrosFiltrados || getRegistros();
  const tbody = document.getElementById('tablaRegistros');
  if (!tbody) return;

  tbody.innerHTML = '';

  if (!registros.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="7">Aún no hay registros guardados.</td>`;
    tbody.appendChild(tr);
    updateStats(getRegistros());
    return;
  }

  registros.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.fecha}</td>
      <td>${formatStudentName(item)}</td>
      <td>${item.curso}</td>
      <td>#${item.metaquest}</td>
      <td>${item.actividad}</td>
      <td>${item.observaciones || '—'}</td>
      <td><button class="table-action" type="button" data-id="${item.id}">Eliminar</button></td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('.table-action').forEach(btn => {
    btn.addEventListener('click', () => deleteRegistro(btn.dataset.id));
  });

  updateStats(getRegistros());
}

function deleteRegistro(id) {
  const registros = getRegistros().filter(item => item.id !== id);
  saveRegistros(registros);
  renderTabla();
}

function exportCsv() {
  const registros = getRegistros();
  if (!registros.length) {
    alert('No hay datos para exportar.');
    return;
  }

  const headers = ['Fecha', 'Nombres', 'Apellidos', 'Curso', 'Meta Quest 2', 'Actividad del día', 'Observaciones'];
  const rows = registros.map(item => [
    item.fecha,
    item.nombres,
    item.apellidos,
    item.curso,
    item.metaquest,
    item.actividad,
    item.observaciones || ''
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = `registro_metaquest2_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function clearAllRegistros() {
  if (!confirm('¿Seguro que quieres borrar todos los registros?')) return;
  localStorage.removeItem(REGISTRO_STORAGE_KEY);
  renderTabla();
}

function setTodayDate() {
  const input = document.getElementById('fecha');
  if (!input || input.value) return;
  input.value = new Date().toISOString().slice(0, 10);
}

function setupForm() {
  const form = document.getElementById('registroForm');
  const message = document.getElementById('formMessage');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const registro = {
      id: crypto.randomUUID(),
      fecha: document.getElementById('fecha').value,
      nombres: document.getElementById('nombres').value.trim(),
      apellidos: document.getElementById('apellidos').value.trim(),
      curso: document.getElementById('curso').value.trim(),
      metaquest: document.getElementById('metaquest').value.trim(),
      actividad: document.getElementById('actividad').value.trim(),
      observaciones: document.getElementById('observaciones').value.trim()
    };

    const registros = getRegistros();
    registros.unshift(registro);
    saveRegistros(registros);
    renderTabla();

    form.reset();
    setTodayDate();
    if (message) message.textContent = 'Registro guardado correctamente.';

    setTimeout(() => {
      if (message) message.textContent = '';
    }, 2600);
  });
}

function setupSearch() {
  const input = document.getElementById('tablaBusqueda');
  if (!input) return;

  input.addEventListener('input', () => {
    const term = input.value.trim().toLowerCase();
    if (!term) {
      renderTabla();
      return;
    }

    const filtrados = getRegistros().filter(item =>
      [item.fecha, item.nombres, item.apellidos, item.curso, item.metaquest, item.actividad, item.observaciones]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );

    renderTabla(filtrados);
  });
}

function setupButtons() {
  document.getElementById('exportCsvBtn')?.addEventListener('click', exportCsv);
  document.getElementById('printBtn')?.addEventListener('click', () => window.print());
  document.getElementById('clearAllBtn')?.addEventListener('click', clearAllRegistros);
}

document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('register-page')) return;
  setTodayDate();
  setupForm();
  setupSearch();
  setupButtons();
  renderTabla();
});
