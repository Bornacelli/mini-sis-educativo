// URL del webhook - Reemplazar con tu URL de webhook.site
// Para obtener una URL: https://webhook.site
const WEBHOOK_URL = 'https://webhook.site/817147a5-84ee-44df-8247-0402ab778af8'; // CAMBIAR ESTA URL

/**
 * Envía una notificación de matrícula al webhook configurado
 * @param {Object} matricula - Datos de la matrícula
 * @returns {Promise<Object>} - Respuesta del webhook
 */
export const enviarNotificacionMatricula = async (matricula) => {
  try {
    const payload = {
      event: 'student.enrolled',
      studentId: matricula.estudiante.id,
      studentName: matricula.estudiante.nombreCompleto,
      studentEmail: matricula.estudiante.email,
      courseId: matricula.curso.id,
      courseName: matricula.curso.nombre,
      courseCredits: matricula.curso.creditos,
      timestamp: Math.floor(Date.now() / 1000),
      enrollmentDate: new Date().toISOString()
    };

    console.log('📤 Enviando webhook:', payload);

    // Usar modo 'no-cors' para evitar errores CORS en desarrollo
    // NOTA: En producción con backend propio, usar modo 'cors' normal
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors', // Permite enviar sin verificar CORS
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    console.log('✅ Webhook enviado (modo no-cors - no se puede verificar respuesta)');

    // En modo no-cors, no podemos leer el status real
    // Pero si llegó aquí, significa que se envió
    return {
      success: true,
      payload,
      timestamp: new Date().toISOString(),
      status: 'enviado (no-cors)',
      note: 'Webhook enviado en modo no-cors. Verifica en webhook.site'
    };
  } catch (error) {
    console.error('❌ Error al enviar webhook:', error);

    // Determinar si es error CORS
    const esCORS = error.message.includes('fetch') || error.message.includes('CORS');

    return {
      success: false,
      error: esCORS
        ? 'Error CORS: El navegador bloqueó la petición. El webhook puede haberse enviado de todas formas. Verifica en webhook.site'
        : error.message,
      payload: payload, // Incluir payload aunque falle
      timestamp: new Date().toISOString()
    };
  }
};

/**
 * Valida la configuración del webhook
 * @returns {boolean} - true si la URL está configurada
 */
export const validarConfiguracionWebhook = () => {
  return WEBHOOK_URL && WEBHOOK_URL !== 'https://webhook.site/unique-id';
};

/**
 * Obtiene la URL del webhook configurada
 * @returns {string} - URL del webhook
 */
export const obtenerWebhookURL = () => {
  return WEBHOOK_URL;
};
