/*
 * app.js - JavaScript que construye la interfaz
 *
 * Los NOMBRES de las funciones y sus parámetros no se cambian: el
 * verificador las llama así. Lo que hay dentro lo escribes tú.
 *
 * Las funciones de los issues #3 y #4 (crearCard, generarHTML, filtrar,
 * buscar, ordenar, aplicarFiltros) NO tocan el DOM: reciben datos y
 * devuelven datos o texto. Solo actualizarVista() e iniciar() usan document.
 *
 * Consulta:
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Template_literals
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
 *   https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener
 *   https://es.javascript.info/array-methods
 */

// Estado de la interfaz: lo que la persona eligió en los controles.
const estado = {
  categoria: 'todas',
  texto: '',
  orden: 'nombre-asc'
};

/* ---------------------------------------------------------------
 * Issue #3 - Datos a tarjetas
 * --------------------------------------------------------------- */

function crearCard(item) {
  return `
    <div class="col">
      <article class="card h-100 border-0 shadow-sm">
        <img class="card-img-top" src="${item.imagen}" alt="Imagen del libro ${item.nombre}" loading="lazy">
        <div class="card-body">
          <span class="badge text-capitalize mb-2">${item.categoria}</span>
          <h3 class="card-title h5">${item.nombre}</h3>
          <p class="card-text">${item.descripcion}</p>
          <p class="mb-1">Autor: ${item.autor}</p>
          <p class="mb-1">Estado: ${item.disponible}</p>
          <p class="paginas fw-bold mb-0">${configuracion.etiquetaValor}: ${item[configuracion.campoOrden]}</p>
        </div>
      </article>
    </div>`;
}

function generarHTML(lista) {
  if (lista.length === 0) {
    return '<p class="col-12 w-100">No hay resultados.</p>';
  }
  return lista.map(crearCard).join('');
}

/* ---------------------------------------------------------------
 * Issue #4 - Filtrar, buscar y ordenar
 * Ninguna de estas funciones modifica la lista que recibe.
 * --------------------------------------------------------------- */

function filtrarPorCategoria(lista, categoria) {
  return categoria === 'todas' ? lista : lista.filter(item => item.categoria === categoria);
}

function buscarPorTexto(lista, texto) {
  const normalizar = valor => valor.trim().toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const consulta = normalizar(texto);
  if (!consulta) return lista;
  return lista.filter(item =>
    normalizar(item.nombre).includes(consulta) || normalizar(item.descripcion).includes(consulta)
  );
}

function ordenarItems(lista, criterio) {
  const copia = [...lista];
  const campo = configuracion.campoOrden;
  if (criterio === 'valor-asc') return copia.sort((a, b) => a[campo] - b[campo]);
  if (criterio === 'valor-desc') return copia.sort((a, b) => b[campo] - a[campo]);
  if (criterio === 'nombre-asc') return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  return copia;
}

function aplicarFiltros(lista, estadoActual) {
  const porCategoria = filtrarPorCategoria(lista, estadoActual.categoria);
  const porTexto = buscarPorTexto(porCategoria, estadoActual.texto);
  return ordenarItems(porTexto, estadoActual.orden);
}

function actualizarVista() {
  const resultados = aplicarFiltros(items, estado);
  document.querySelector('#catalogo').innerHTML = generarHTML(resultados);
  document.querySelector('#contador').textContent = `Mostrando ${resultados.length} de ${items.length} resultados`;
}

function iniciar() {
  const botones = document.querySelectorAll('button[data-categoria]');
  function marcarCategoria() {
    botones.forEach(boton => {
      const activo = boton.dataset.categoria === estado.categoria;
      boton.setAttribute('aria-pressed', String(activo));
      boton.classList.toggle('active', activo);
    });
  }

  botones.forEach(boton => {
    boton.addEventListener('click', () => {
      estado.categoria = boton.dataset.categoria;
      marcarCategoria();
      actualizarVista();
    });
  });
  document.querySelector('#buscador').addEventListener('input', evento => {
    estado.texto = evento.target.value;
    actualizarVista();
  });
  document.querySelector('#orden').addEventListener('change', evento => {
    estado.orden = evento.target.value;
    actualizarVista();
  });
  marcarCategoria();
  actualizarVista();
}

// No cambies estas líneas: así el archivo también carga en el verificador,
// donde no existe document.
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', iniciar);
}
