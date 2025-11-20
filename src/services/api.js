// Configuración base para todas las llamadas a APIs
const BASE_URL = 'https://dummyjson.com';

/**
 * Función helper para hacer peticiones fetch con manejo de errores
 * @param {string} endpoint - El endpoint a consultar
 * @param {object} options - Opciones de configuración para fetch
 * @returns {Promise} - Promesa con la respuesta parseada
 */
export const fetchAPI = async (endpoint, options = {}) => {
  try {
    const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error en fetchAPI:', error);
    throw error;
  }
};

/**
 * Función para hacer POST requests
 * @param {string} endpoint - El endpoint a consultar
 * @param {object} body - El cuerpo de la petición
 * @returns {Promise} - Promesa con la respuesta
 */
export const postAPI = async (endpoint, body) => {
  return fetchAPI(endpoint, {
    method: 'POST',
    body: JSON.stringify(body),
  });
};

export default fetchAPI;
