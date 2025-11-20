import { fetchAPI } from './api';

/**
 * Obtiene la lista completa de estudiantes desde la API
 * Transforma los datos de usuarios en estudiantes con información académica
 * @returns {Promise<Array>} - Array de estudiantes
 */
export const obtenerEstudiantes = async () => {
  try {
    const response = await fetchAPI('/users');

    // Transformar usuarios en estudiantes con información académica
    const estudiantes = response.users.map(user => ({
      id: user.id,
      nombreCompleto: `${user.firstName} ${user.lastName}`,
      email: user.email,
      facultad: user.company?.department || 'Sin Asignar',
      telefono: user.phone,
      edad: user.age,
      genero: user.gender,
      imagen: user.image,
      // Estado de matrícula manejado en el frontend
      estado: 'Activo'
    }));

    return estudiantes;
  } catch (error) {
    console.error('Error al obtener estudiantes:', error);
    throw new Error('No se pudieron cargar los estudiantes. Por favor, intenta nuevamente.');
  }
};

/**
 * Busca estudiantes por nombre o email
 * @param {Array} estudiantes - Lista de estudiantes
 * @param {string} termino - Término de búsqueda
 * @returns {Array} - Estudiantes filtrados
 */
export const buscarEstudiantes = (estudiantes, termino) => {
  if (!termino || termino.trim() === '') {
    return estudiantes;
  }

  const terminoLower = termino.toLowerCase().trim();

  return estudiantes.filter(estudiante =>
    estudiante.nombreCompleto.toLowerCase().includes(terminoLower) ||
    estudiante.email.toLowerCase().includes(terminoLower) ||
    estudiante.facultad.toLowerCase().includes(terminoLower)
  );
};

/**
 * Obtiene un estudiante por su ID
 * @param {Array} estudiantes - Lista de estudiantes
 * @param {number} id - ID del estudiante
 * @returns {Object|null} - Estudiante encontrado o null
 */
export const obtenerEstudiantePorId = (estudiantes, id) => {
  return estudiantes.find(estudiante => estudiante.id === id) || null;
};
