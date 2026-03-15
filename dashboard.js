// =============================================
//   DASHBOARD — dashboard.js
// =============================================
import { obtenerUsuarios, obtenerPostsDeUsuario } from './api.js';

// ── 1. Selección de elementos ─────────────────
const contenedor = document.getElementById('contenedor-usuarios');
const spinner    = document.getElementById('spinner');
const estado     = document.getElementById('estado');
const emptyHint  = document.getElementById('emptyHint');

// ── 2. Función de estado visual ───────────────
// tipo: 'info' | 'ok' | 'error'
function mostrarEstado(msg, tipo = 'info') {
  estado.textContent = msg;
  estado.className   = `estado-${tipo}`;
}

// ── 3. Renderizar tarjeta de usuario ──────────
function renderizarTarjeta(usuario) {
  const card = document.createElement('article');
  card.className = 'tarjeta-usuario';

  card.innerHTML = `
    <span class="user-id">usuario #${usuario.id}</span>
    <h3>${usuario.name}</h3>
    <p>📧 <span>${usuario.email}</span></p>
    <p>🌐 <span>${usuario.website}</span></p>
    <p>🏢 <span>${usuario.company.name}</span></p>
    <p>📍 <span>${usuario.address.city}</span></p>
    <button class="btn-posts" data-id="${usuario.id}" data-abierto="false">
      Ver publicaciones ↓
    </button>
    <div class="posts-container" hidden></div>
  `;

  // ── Evento: cargar posts al hacer clic ──
  card.querySelector('.btn-posts').addEventListener('click', async (e) => {
    const btn       = e.currentTarget;
    const postsDiv  = card.querySelector('.posts-container');
    const abierto   = btn.dataset.abierto === 'true';

    // Toggle: si ya está abierto, ocultarlo
    if (abierto) {
      postsDiv.hidden     = true;
      btn.dataset.abierto = 'false';
      btn.textContent     = 'Ver publicaciones ↓';
      return;
    }

    // Mostrar sección y spinner de carga
    postsDiv.hidden     = false;
    btn.dataset.abierto = 'true';
    btn.textContent     = 'Ocultar publicaciones ↑';
    postsDiv.innerHTML  = '<em>Cargando posts…</em>';

    try {
      const posts = await obtenerPostsDeUsuario(usuario.id);

      // Mostrar solo los primeros 3 posts
      postsDiv.innerHTML = posts.slice(0, 3)
        .map(p => `<div class="post-item"><strong>${p.title}</strong></div>`)
        .join('');

    } catch (err) {
      postsDiv.innerHTML = `<span class="error">Error: ${err.message}</span>`;
    }
  });

  return card;
}

// ── 4. Cargar usuarios ────────────────────────
document.getElementById('btnCargar').addEventListener('click', async () => {
  // Preparar UI
  spinner.hidden       = false;
  contenedor.innerHTML = '';
  emptyHint.hidden     = true;
  mostrarEstado('Solicitando datos...', 'info');

  try {
    const usuarios = await obtenerUsuarios();

    // Renderizar cada tarjeta
    usuarios.forEach(u => contenedor.appendChild(renderizarTarjeta(u)));

    mostrarEstado(`✓ ${usuarios.length} usuarios cargados`, 'ok');

  } catch (err) {
    mostrarEstado(`Error: ${err.message}`, 'error');
    contenedor.innerHTML = `
      <p style="color:var(--danger); font-family:var(--mono); font-size:.85rem; padding:32px 0;">
        No se pudo conectar con la API. Verifica tu conexión.
      </p>
    `;
  } finally {
    // Siempre se ejecuta, haya error o no
    spinner.hidden = true;
  }
});

// ── 5. Limpiar dashboard ──────────────────────
document.getElementById('btnLimpiar').addEventListener('click', () => {
  contenedor.innerHTML = '';
  emptyHint.hidden     = false;
  document.getElementById('busqueda').value = '';
  mostrarEstado('Dashboard limpio', 'info');
});

// ── 6. Filtro de búsqueda en tiempo real ──────
document.getElementById('busqueda').addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();

  document.querySelectorAll('.tarjeta-usuario').forEach(card => {
    const nombre  = card.querySelector('h3').textContent.toLowerCase();
    const empresa = card.querySelector('p:nth-child(5) span').textContent.toLowerCase();

    // Busca por nombre o empresa
    card.hidden = !(nombre.includes(query) || empresa.includes(query));
  });
});