// Utilidades para formatear datos

/**
 * Formatea una fecha a formato legible en español
 * @param {string|Date} fecha - Fecha a formatear
 * @returns {string} - Fecha formateada
 */
export const formatearFecha = (fecha) => {
  if (!fecha) return 'N/A';

  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;

  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Formatea una fecha con hora
 * @param {string|Date} fecha - Fecha a formatear
 * @returns {string} - Fecha y hora formateada
 */
export const formatearFechaHora = (fecha) => {
  if (!fecha) return 'N/A';

  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;

  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Formatea una fecha a formato relativo (hace X minutos, etc.)
 * @param {string|Date} fecha - Fecha a formatear
 * @returns {string} - Fecha en formato relativo
 */
export const formatearFechaRelativa = (fecha) => {
  if (!fecha) return 'N/A';

  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;
  const ahora = new Date();
  const diferencia = ahora - date;

  const segundos = Math.floor(diferencia / 1000);
  const minutos = Math.floor(segundos / 60);
  const horas = Math.floor(minutos / 60);
  const dias = Math.floor(horas / 24);

  if (segundos < 60) return 'Hace unos segundos';
  if (minutos < 60) return `Hace ${minutos} minuto${minutos !== 1 ? 's' : ''}`;
  if (horas < 24) return `Hace ${horas} hora${horas !== 1 ? 's' : ''}`;
  if (dias < 7) return `Hace ${dias} día${dias !== 1 ? 's' : ''}`;

  return formatearFecha(fecha);
};

/**
 * Trunca un texto a una longitud específica
 * @param {string} texto - Texto a truncar
 * @param {number} longitud - Longitud máxima
 * @returns {string} - Texto truncado
 */
export const truncarTexto = (texto, longitud = 100) => {
  if (!texto) return '';
  if (texto.length <= longitud) return texto;
  return `${texto.substring(0, longitud)}...`;
};

/**
 * Capitaliza la primera letra de cada palabra
 * @param {string} texto - Texto a capitalizar
 * @returns {string} - Texto capitalizado
 */
export const capitalizarTexto = (texto) => {
  if (!texto) return '';
  return texto
    .split(' ')
    .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Formatea un número de créditos académicos
 * @param {number} creditos - Número de créditos
 * @returns {string} - Créditos formateados
 */
export const formatearCreditos = (creditos) => {
  return `${creditos} ${creditos === 1 ? 'crédito' : 'créditos'}`;
};

/**
 * Genera iniciales de un nombre
 * @param {string} nombre - Nombre completo
 * @returns {string} - Iniciales
 */
export const generarIniciales = (nombre) => {
  if (!nombre) return '';

  const palabras = nombre.trim().split(' ');
  if (palabras.length === 1) return palabras[0].substring(0, 2).toUpperCase();

  return (palabras[0][0] + palabras[palabras.length - 1][0]).toUpperCase();
};

/**
 * Formatea un email ocultando parte del dominio
 * @param {string} email - Email a formatear
 * @returns {string} - Email formateado
 */
export const formatearEmail = (email) => {
  if (!email) return '';

  const [usuario, dominio] = email.split('@');
  if (!dominio) return email;

  const usuarioVisible = usuario.length > 3
    ? usuario.substring(0, 3) + '***'
    : usuario;

  return `${usuarioVisible}@${dominio}`;
};
