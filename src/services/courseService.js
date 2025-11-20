import { fetchAPI } from './api';

/**
 * Obtiene la lista de cursos desde la API
 * Transforma productos en cursos académicos
 * @returns {Promise<Array>} - Array de cursos
 */
export const obtenerCursos = async () => {
  try {
    const response = await fetchAPI('/products?limit=10');

    // Transformar productos en cursos académicos
    const cursos = response.products.map(product => ({
      id: product.id,
      nombre: product.title,
      descripcion: product.description,
      creditos: Math.floor(product.price / 10) || 3, // Convertir precio en créditos (1-20)
      dificultad: product.rating, // Rating como nivel de dificultad
      imagen: product.thumbnail,
      categoria: product.category,
      disponible: product.stock > 0
    }));

    return cursos;
  } catch (error) {
    console.error('Error al obtener cursos:', error);
    throw new Error('No se pudieron cargar los cursos. Por favor, intenta nuevamente.');
  }
};

/**
 * Obtiene un curso por su ID
 * @param {Array} cursos - Lista de cursos
 * @param {number} id - ID del curso
 * @returns {Object|null} - Curso encontrado o null
 */
export const obtenerCursoPorId = (cursos, id) => {
  return cursos.find(curso => curso.id === id) || null;
};

/**
 * Filtra cursos por categoría
 * @param {Array} cursos - Lista de cursos
 * @param {string} categoria - Categoría a filtrar
 * @returns {Array} - Cursos filtrados
 */
export const filtrarCursosPorCategoria = (cursos, categoria) => {
  if (!categoria || categoria === 'todas') {
    return cursos;
  }
  return cursos.filter(curso => curso.categoria === categoria);
};

/**
 * Busca cursos por nombre o descripción
 * @param {Array} cursos - Lista de cursos
 * @param {string} termino - Término de búsqueda
 * @returns {Array} - Cursos filtrados
 */
export const buscarCursos = (cursos, termino) => {
  if (!termino || termino.trim() === '') {
    return cursos;
  }

  const terminoLower = termino.toLowerCase().trim();

  return cursos.filter(curso =>
    curso.nombre.toLowerCase().includes(terminoLower) ||
    curso.descripcion.toLowerCase().includes(terminoLower) ||
    curso.categoria.toLowerCase().includes(terminoLower)
  );
};

/**
 * Obtiene las categorías únicas de los cursos
 * @param {Array} cursos - Lista de cursos
 * @returns {Array} - Array de categorías únicas
 */
export const obtenerCategorias = (cursos) => {
  const categorias = cursos.map(curso => curso.categoria);
  return ['todas', ...new Set(categorias)];
};
