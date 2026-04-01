
(() => {
  const storageKey = 'vr-registros-clase';
  const form = document.getElementById('registroForm');
  const tbody = document.getElementById('registroBody');
  const emptyState = document.getElementById('emptyState');
  const searchInput = document.getElementById('searchInput');
  const exportBtn = document.getElementById('exportCsv');
  const clearBtn = document.getElementById('clearAll');
  const duplicateBtn = document.getElementById('duplicateLast');
  const summary = {
    total: document.getElementById('sumTotal'),
    cursos: document.getElementById('sumCursos'),
    quest: document.getElementById('sumQuest'),
    actividad: document.getElementById('sumActividad')
  };

  const state = {
    items: load(),
    filter: ''
  };

  function load(){
    try{
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch {
      return [];
    }
  }

  function save(){
    localStorage.setItem(storageKey, JSON.stringify(state.items));
  }

  function escapeHtml(str){
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function render(){
    const query = state.filter.trim().toLowerCase();
    const items = state.items.filter(item => {
      if (!query) return true;
      return Object.values(item).join(' ').toLowerCase().includes(query);
    });

    tbody.innerHTML = items.map((item) => `
      <tr>
        <td>${escapeHtml(item.fecha)}</td>
        <td><strong>${escapeHtml(item.nombres)} ${escapeHtml(item.apellidos)}</strong></td>
        <td>${escapeHtml(item.curso)}</td>
        <td>Meta Quest ${escapeHtml(item.metaQuest)}</td>
        <td>${escapeHtml(item.actividad)}</td>
        <td>${escapeHtml(item.observaciones || '—')}</td>
        <td>
          <div class="table-actions">
            <button class="icon-btn" data-action="edit" data-id="${item.id}">✏️ Editar</button>
            <button class="icon-btn" data-action="delete" data-id="${item.id}">🗑️ Borrar</button>
          </div>
        </td>
      </tr>
    `).join('');

    emptyState.hidden = items.length > 0;
    updateSummary(items);
  }

  function updateSummary(items){
    const uniqueCursos = new Set(items.map(i => i.curso).filter(Boolean));
    const uniqueQuest = new Set(items.map(i => i.metaQuest).filter(Boolean));
    const actividadMap = new Map();
    items.forEach(i => {
      const key = i.actividad || 'Sin actividad';
      actividadMap.set(key, (actividadMap.get(key) || 0) + 1);
    });
    let topActividad = '—';
    let max = 0;
    actividadMap.forEach((count, key) => {
      if (count > max){
        max = count;
        topActividad = key;
      }
    });

    summary.total.textContent = String(items.length);
    summary.cursos.textContent = String(uniqueCursos.size);
    summary.quest.textContent = String(uniqueQuest.size);
    summary.actividad.textContent = topActividad;
  }

  function resetForm(){
    form.reset();
    form.dataset.editingId = '';
    const submitLabel = form.querySelector('[type="submit"] .label');
    if (submitLabel) submitLabel.textContent = 'Guardar registro';
    document.getElementById('fecha').valueAsDate = new Date();
  }

  function upsert(item){
    const idx = state.items.findIndex(i => i.id === item.id);
    if (idx >= 0) state.items[idx] = item;
    else state.items.unshift(item);
    save();
    render();
  }

  function formToItem(){
    const fd = new FormData(form);
    return {
      id: form.dataset.editingId || crypto.randomUUID(),
      fecha: fd.get('fecha'),
      nombres: fd.get('nombres').trim(),
      apellidos: fd.get('apellidos').trim(),
      curso: fd.get('curso'),
      metaQuest: fd.get('metaQuest'),
      actividad: fd.get('actividad').trim(),
      observaciones: fd.get('observaciones').trim()
    };
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const item = formToItem();
    upsert(item);
    resetForm();
  });

  tbody?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const item = state.items.find(i => i.id === id);
    if (!item) return;

    if (action === 'delete'){
      if (!confirm(`¿Eliminar el registro de ${item.nombres} ${item.apellidos}?`)) return;
      state.items = state.items.filter(i => i.id !== id);
      save();
      render();
      return;
    }

    if (action === 'edit'){
      form.dataset.editingId = item.id;
      form.fecha.value = item.fecha;
      form.nombres.value = item.nombres;
      form.apellidos.value = item.apellidos;
      form.curso.value = item.curso;
      form.metaQuest.value = item.metaQuest;
      form.actividad.value = item.actividad;
      form.observaciones.value = item.observaciones;
      const submitLabel = form.querySelector('[type="submit"] .label');
      if (submitLabel) submitLabel.textContent = 'Actualizar registro';
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  searchInput?.addEventListener('input', (e) => {
    state.filter = e.target.value;
    render();
  });

  exportBtn?.addEventListener('click', () => {
    const headers = ['Fecha', 'Nombres', 'Apellidos', 'Curso', 'Meta Quest', 'Actividad', 'Observaciones'];
    const rows = state.items.map(item => [
      item.fecha, item.nombres, item.apellidos, item.curso, item.metaQuest, item.actividad, item.observaciones
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(value => `"${String(value ?? '').replaceAll('"','""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `registro_taller_vr_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  clearBtn?.addEventListener('click', () => {
    if (!state.items.length) return;
    if (!confirm('¿Seguro que deseas borrar todos los registros guardados en este navegador?')) return;
    state.items = [];
    save();
    render();
  });

  duplicateBtn?.addEventListener('click', () => {
    if (!state.items.length) return;
    const last = structuredClone(state.items[0]);
    last.id = crypto.randomUUID();
    last.fecha = new Date().toISOString().slice(0,10);
    state.items.unshift(last);
    save();
    render();
  });

  document.getElementById('todayDefault')?.addEventListener('click', () => {
    document.getElementById('fecha').valueAsDate = new Date();
  });

  resetForm();
  render();
})();
