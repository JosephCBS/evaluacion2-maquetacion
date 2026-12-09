const configuracion = {
  titulo: 'Páginas Abiertas',
  campoOrden: 'paginas',
  etiquetaValor: 'Páginas'
};

const items = [
  ['El viejo y el mar', 'novela', 'Un pescador y su lucha con un pez gigante.', 128, 'Ernest Hemingway', 'disponible'],
  ['María', 'novela', 'Clásico de la literatura colombiana.', 340, 'Jorge Isaacs', 'prestado'],
  ['El principito', 'novela', 'Un pequeño príncipe que viaja entre planetas.', 96, 'Antoine de Saint-Exupéry', 'disponible'],
  ['Breve historia del tiempo', 'ciencia', 'El universo explicado para todos.', 256, 'Stephen Hawking', 'disponible'],
  ['El gen egoísta', 'ciencia', 'La evolución vista desde los genes.', 400, 'Richard Dawkins', 'prestado'],
  ['Cosmos', 'ciencia', 'Un viaje por la historia de la ciencia.', 366, 'Carl Sagan', 'disponible'],
  ['Historia de Colombia', 'historia', 'De la época precolombina a hoy.', 512, 'Varios autores', 'disponible'],
  ['El diario de Ana Frank', 'historia', 'El diario de una niña en la Segunda Guerra.', 352, 'Ana Frank', 'prestado'],
  ['Sapiens', 'historia', 'Breve historia de la humanidad.', 496, 'Yuval Noah Harari', 'disponible'],
  ['Donde viven los monstruos', 'infantil', 'Max viaja a una isla de monstruos.', 48, 'Maurice Sendak', 'disponible'],
  ['Cuentos de la selva', 'infantil', 'Relatos con animales de la selva.', 120, 'Horacio Quiroga', 'disponible'],
  ['Matilda', 'infantil', 'Una niña lectora con poderes especiales.', 240, 'Roald Dahl', 'prestado']
].map(([nombre, categoria, descripcion, paginas, autor, disponible], indice) => ({
  id: indice + 1,
  nombre,
  categoria,
  descripcion,
  imagen: 'img/placeholder.svg',
  paginas,
  autor,
  disponible
}));
