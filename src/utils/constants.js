// Constantes de la aplicación

// Estados de matrícula
export const ESTADOS_MATRICULA = {
  ACTIVO: 'Activo',
  INACTIVO: 'Inactivo',
  MATRICULADO: 'Matriculado'
};

// Tipos de notificaciones
export const TIPOS_NOTIFICACION = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info'
};

// Configuración de paginación
export const ITEMS_POR_PAGINA = {
  ESTUDIANTES: 10,
  CURSOS: 6,
  HISTORIAL: 10
};

// Claves de localStorage
export const STORAGE_KEYS = {
  MATRICULAS: 'mini-sis-matriculas',
  WEBHOOKS: 'mini-sis-webhooks-history'
};

// Límite de webhooks guardados
export const MAX_WEBHOOKS_HISTORY = 50;

// Niveles de dificultad de cursos
export const NIVELES_DIFICULTAD = {
  1: 'Muy Fácil',
  2: 'Fácil',
  3: 'Intermedio',
  4: 'Difícil',
  5: 'Muy Difícil'
};

// Colores para estados
export const COLORES_ESTADO = {
  Activo: 'bg-green-100 text-green-800',
  Inactivo: 'bg-gray-100 text-gray-800',
  Matriculado: 'bg-blue-100 text-blue-800'
};

// Mensajes de la aplicación
export const MENSAJES = {
  EXITO_MATRICULA: '¡Estudiante matriculado exitosamente!',
  ERROR_MATRICULA: 'Error al matricular estudiante',
  ERROR_CARGAR_DATOS: 'Error al cargar los datos',
  MATRICULA_DUPLICADA: 'El estudiante ya está matriculado en este curso',
  SELECCIONAR_ESTUDIANTE: 'Por favor, selecciona un estudiante',
  SELECCIONAR_CURSO: 'Por favor, selecciona un curso',
  WEBHOOK_ENVIADO: 'Notificación enviada exitosamente',
  WEBHOOK_ERROR: 'Error al enviar notificación webhook',
  CONFIRMAR_LIMPIAR: '¿Estás seguro de que quieres limpiar todos los datos? Esta acción no se puede deshacer.',
  DATOS_LIMPIADOS: 'Todos los datos han sido limpiados exitosamente'
};

// Rutas de navegación
export const RUTAS = {
  HOME: '/',
  ESTUDIANTES: '/estudiantes',
  CURSOS: '/cursos',
  MATRICULAR: '/matricular',
  HISTORIAL: '/historial'
};

// Navegación
export const MENU_ITEMS = [
  { nombre: 'Dashboard', ruta: RUTAS.HOME, icono: '📊' },
  { nombre: 'Estudiantes', ruta: RUTAS.ESTUDIANTES, icono: '👥' },
  { nombre: 'Cursos', ruta: RUTAS.CURSOS, icono: '📚' },
  { nombre: 'Matricular', ruta: RUTAS.MATRICULAR, icono: '✏️' },
  { nombre: 'Historial', ruta: RUTAS.HISTORIAL, icono: '📋' }
];
