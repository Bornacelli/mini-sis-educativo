import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { validarMatriculaDuplicada, validarSeleccionMatricula } from '../utils/validators';
import { enviarNotificacionMatricula } from '../services/webhookService';
import { STORAGE_KEYS, MENSAJES, MAX_WEBHOOKS_HISTORY } from '../utils/constants';

/**
 * Hook personalizado para manejar la lógica de matrículas
 * @returns {Object} - Estado y funciones relacionadas con matrículas
 */
export const useEnrollments = () => {
  const [matriculas, setMatriculas] = useLocalStorage(STORAGE_KEYS.MATRICULAS, []);
  const [webhooksHistory, setWebhooksHistory] = useLocalStorage(STORAGE_KEYS.WEBHOOKS, []);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Matricula un estudiante en un curso
   */
  const matricularEstudiante = useCallback(async (estudiante, curso) => {
    try {
      setCargando(true);
      setError(null);

      // Validar que se hayan seleccionado estudiante y curso
      const validacion = validarSeleccionMatricula(estudiante, curso);
      if (!validacion.valido) {
        setError(validacion.mensaje);
        return { success: false, mensaje: validacion.mensaje };
      }

      // Validar que no exista la matrícula
      if (validarMatriculaDuplicada(matriculas, estudiante.id, curso.id)) {
        setError(MENSAJES.MATRICULA_DUPLICADA);
        return { success: false, mensaje: MENSAJES.MATRICULA_DUPLICADA };
      }

      // Crear la matrícula
      const nuevaMatricula = {
        id: Date.now(),
        estudiante,
        curso,
        fecha: new Date().toISOString(),
        timestamp: Date.now()
      };

      // Guardar matrícula
      setMatriculas(prev => [...prev, nuevaMatricula]);

      // Enviar webhook
      const webhookResponse = await enviarNotificacionMatricula(nuevaMatricula);

      // Guardar en historial de webhooks (limitado a MAX_WEBHOOKS_HISTORY)
      setWebhooksHistory(prev => {
        const nuevo = [{
          ...webhookResponse,
          matriculaId: nuevaMatricula.id,
          estudiante: estudiante.nombreCompleto,
          curso: curso.nombre
        }, ...prev];

        // Mantener solo los últimos MAX_WEBHOOKS_HISTORY
        return nuevo.slice(0, MAX_WEBHOOKS_HISTORY);
      });

      return {
        success: true,
        mensaje: MENSAJES.EXITO_MATRICULA,
        matricula: nuevaMatricula,
        webhookEnviado: webhookResponse.success
      };

    } catch (err) {
      const mensajeError = err.message || MENSAJES.ERROR_MATRICULA;
      setError(mensajeError);
      return { success: false, mensaje: mensajeError };
    } finally {
      setCargando(false);
    }
  }, [matriculas, setMatriculas, setWebhooksHistory]);

  /**
   * Obtiene las últimas matrículas
   */
  const obtenerUltimasMatriculas = useCallback((cantidad = 5) => {
    return matriculas
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, cantidad);
  }, [matriculas]);

  /**
   * Obtiene estadísticas de matrículas por curso
   */
  const obtenerEstadisticasPorCurso = useCallback(() => {
    const stats = {};

    matriculas.forEach(matricula => {
      const cursoNombre = matricula.curso.nombre;
      if (stats[cursoNombre]) {
        stats[cursoNombre]++;
      } else {
        stats[cursoNombre] = 1;
      }
    });

    return Object.entries(stats).map(([nombre, cantidad]) => ({
      nombre,
      cantidad
    }));
  }, [matriculas]);

  /**
   * Limpia todas las matrículas y el historial
   */
  const limpiarTodo = useCallback(() => {
    setMatriculas([]);
    setWebhooksHistory([]);
    setError(null);
  }, [setMatriculas, setWebhooksHistory]);

  /**
   * Verifica si un estudiante está matriculado en un curso
   */
  const estaMatriculado = useCallback((estudianteId, cursoId) => {
    return validarMatriculaDuplicada(matriculas, estudianteId, cursoId);
  }, [matriculas]);

  /**
   * Obtiene las matrículas de un estudiante específico
   */
  const obtenerMatriculasEstudiante = useCallback((estudianteId) => {
    return matriculas.filter(m => m.estudiante.id === estudianteId);
  }, [matriculas]);

  /**
   * Obtiene las matrículas de un curso específico
   */
  const obtenerMatriculasCurso = useCallback((cursoId) => {
    return matriculas.filter(m => m.curso.id === cursoId);
  }, [matriculas]);

  return {
    matriculas,
    webhooksHistory,
    cargando,
    error,
    matricularEstudiante,
    obtenerUltimasMatriculas,
    obtenerEstadisticasPorCurso,
    limpiarTodo,
    estaMatriculado,
    obtenerMatriculasEstudiante,
    obtenerMatriculasCurso,
    totalMatriculas: matriculas.length
  };
};

export default useEnrollments;
