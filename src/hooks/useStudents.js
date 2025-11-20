import { useState, useEffect } from 'react';
import { obtenerEstudiantes, buscarEstudiantes } from '../services/studentService';

/**
 * Hook personalizado para manejar la lógica de estudiantes
 * @returns {Object} - Estado y funciones relacionadas con estudiantes
 */
export const useStudents = () => {
  const [estudiantes, setEstudiantes] = useState([]);
  const [estudiantesFiltrados, setEstudiantesFiltrados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  // Cargar estudiantes al montar el componente
  useEffect(() => {
    cargarEstudiantes();
  }, []);

  // Filtrar estudiantes cuando cambia el término de búsqueda
  useEffect(() => {
    if (estudiantes.length > 0) {
      const filtrados = buscarEstudiantes(estudiantes, terminoBusqueda);
      setEstudiantesFiltrados(filtrados);
    }
  }, [estudiantes, terminoBusqueda]);

  const cargarEstudiantes = async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await obtenerEstudiantes();
      setEstudiantes(data);
      setEstudiantesFiltrados(data);
    } catch (err) {
      setError(err.message);
      console.error('Error al cargar estudiantes:', err);
    } finally {
      setCargando(false);
    }
  };

  const buscar = (termino) => {
    setTerminoBusqueda(termino);
  };

  const limpiarBusqueda = () => {
    setTerminoBusqueda('');
  };

  return {
    estudiantes,
    estudiantesFiltrados,
    cargando,
    error,
    terminoBusqueda,
    buscar,
    limpiarBusqueda,
    recargar: cargarEstudiantes
  };
};

export default useStudents;
