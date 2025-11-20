// Utilidades para validaciones

/**
 * Valida si un email tiene formato correcto
 * @param {string} email - Email a validar
 * @returns {boolean} - true si es válido
 */
export const validarEmail = (email) => {
  if (!email) return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Valida si una matrícula ya existe
 * @param {Array} matriculas - Lista de matrículas existentes
 * @param {number} estudianteId - ID del estudiante
 * @param {number} cursoId - ID del curso
 * @returns {boolean} - true si ya existe
 */
export const validarMatriculaDuplicada = (matriculas, estudianteId, cursoId) => {
  return matriculas.some(
    matricula =>
      matricula.estudiante.id === estudianteId &&
      matricula.curso.id === cursoId
  );
};

/**
 * Valida si se han seleccionado estudiante y curso
 * @param {Object|null} estudiante - Estudiante seleccionado
 * @param {Object|null} curso - Curso seleccionado
 * @returns {Object} - {valido: boolean, mensaje: string}
 */
export const validarSeleccionMatricula = (estudiante, curso) => {
  if (!estudiante) {
    return {
      valido: false,
      mensaje: 'Por favor, selecciona un estudiante'
    };
  }

  if (!curso) {
    return {
      valido: false,
      mensaje: 'Por favor, selecciona un curso'
    };
  }

  return {
    valido: true,
    mensaje: ''
  };
};

/**
 * Valida un término de búsqueda
 * @param {string} termino - Término a validar
 * @returns {boolean} - true si es válido
 */
export const validarTerminoBusqueda = (termino) => {
  return termino && termino.trim().length >= 2;
};

/**
 * Valida un número de página
 * @param {number} pagina - Número de página
 * @param {number} totalPaginas - Total de páginas disponibles
 * @returns {boolean} - true si es válido
 */
export const validarNumeroPagina = (pagina, totalPaginas) => {
  return pagina >= 1 && pagina <= totalPaginas;
};

/**
 * Valida si hay datos en localStorage
 * @param {string} key - Clave de localStorage
 * @returns {boolean} - true si hay datos
 */
export const validarDatosLocalStorage = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data !== null && data !== undefined && data !== '';
  } catch (error) {
    console.error('Error al validar localStorage:', error);
    return false;
  }
};

/**
 * Valida estructura de objeto estudiante
 * @param {Object} estudiante - Objeto estudiante
 * @returns {boolean} - true si es válido
 */
export const validarEstructuraEstudiante = (estudiante) => {
  return (
    estudiante &&
    typeof estudiante === 'object' &&
    estudiante.id &&
    estudiante.nombreCompleto &&
    estudiante.email
  );
};

/**
 * Valida estructura de objeto curso
 * @param {Object} curso - Objeto curso
 * @returns {boolean} - true si es válido
 */
export const validarEstructuraCurso = (curso) => {
  return (
    curso &&
    typeof curso === 'object' &&
    curso.id &&
    curso.nombre &&
    typeof curso.creditos === 'number'
  );
};

/**
 * Valida datos antes de enviar webhook
 * @param {Object} datos - Datos a enviar
 * @returns {Object} - {valido: boolean, mensaje: string}
 */
export const validarDatosWebhook = (datos) => {
  if (!datos.estudiante || !datos.curso) {
    return {
      valido: false,
      mensaje: 'Datos incompletos para enviar webhook'
    };
  }

  if (!validarEstructuraEstudiante(datos.estudiante)) {
    return {
      valido: false,
      mensaje: 'Estructura de estudiante inválida'
    };
  }

  if (!validarEstructuraCurso(datos.curso)) {
    return {
      valido: false,
      mensaje: 'Estructura de curso inválida'
    };
  }

  return {
    valido: true,
    mensaje: ''
  };
};
