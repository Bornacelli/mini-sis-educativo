import { useState, useEffect } from 'react';
import { obtenerCursos, buscarCursos, filtrarCursosPorCategoria } from '../services/courseService';

/**
 * Hook personalizado para manejar la lógica de cursos
 * @returns {Object} - Estado y funciones relacionadas con cursos
 */
export const useCourses = () => {
  const [cursos, setCursos] = useState([]);
  const [cursosFiltrados, setCursosFiltrados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');

  // Cargar cursos al montar el componente
  useEffect(() => {
    cargarCursos();
  }, []);

  // Filtrar cursos cuando cambia el término de búsqueda o la categoría
  useEffect(() => {
    if (cursos.length > 0) {
      let filtrados = cursos;

      // Filtrar por categoría
      if (categoriaSeleccionada !== 'todas') {
        filtrados = filtrarCursosPorCategoria(filtrados, categoriaSeleccionada);
      }

      // Filtrar por término de búsqueda
      if (terminoBusqueda.trim() !== '') {
        filtrados = buscarCursos(filtrados, terminoBusqueda);
      }

      setCursosFiltrados(filtrados);
    }
  }, [cursos, terminoBusqueda, categoriaSeleccionada]);

  const cargarCursos = async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await obtenerCursos();
      setCursos(data);
      setCursosFiltrados(data);
    } catch (err) {
      setError(err.message);
      console.error('Error al cargar cursos:', err);
    } finally {
      setCargando(false);
    }
  };

  const buscar = (termino) => {
    setTerminoBusqueda(termino);
  };

  const filtrarPorCategoria = (categoria) => {
    setCategoriaSeleccionada(categoria);
  };

  const limpiarFiltros = () => {
    setTerminoBusqueda('');
    setCategoriaSeleccionada('todas');
  };

  return {
    cursos,
    cursosFiltrados,
    cargando,
    error,
    terminoBusqueda,
    categoriaSeleccionada,
    buscar,
    filtrarPorCategoria,
    limpiarFiltros,
    recargar: cargarCursos
  };
};

export default useCourses;
