import { useState } from 'react';
import CourseCard from './CourseCard';
import Pagination from '../common/Pagination';
import { ITEMS_POR_PAGINA } from '../../utils/constants';

/**
 * Componente CourseGrid para mostrar grid de cursos con paginación
 */
const CourseGrid = ({ cursos, onSeleccionar, cursoSeleccionado }) => {
  const [paginaActual, setPaginaActual] = useState(1);

  const itemsPorPagina = ITEMS_POR_PAGINA.CURSOS;
  const totalPaginas = Math.ceil(cursos.length / itemsPorPagina);

  // Calcular cursos de la página actual
  const indiceInicio = (paginaActual - 1) * itemsPorPagina;
  const indiceFin = indiceInicio + itemsPorPagina;
  const cursosPagina = cursos.slice(indiceInicio, indiceFin);

  const handleCambioPagina = (nuevaPagina) => {
    setPaginaActual(nuevaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (cursos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No se encontraron cursos
        </h3>
        <p className="text-gray-600">
          Intenta ajustar tu búsqueda o filtros
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Grid de cursos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cursosPagina.map(curso => (
          <CourseCard
            key={curso.id}
            curso={curso}
            onClick={onSeleccionar}
            seleccionado={cursoSeleccionado?.id === curso.id}
          />
        ))}
      </div>

      {/* Paginación */}
      {totalPaginas > 1 && (
        <div className="mt-8">
          <Pagination
            paginaActual={paginaActual}
            totalPaginas={totalPaginas}
            onCambioPagina={handleCambioPagina}
            itemsPorPagina={itemsPorPagina}
            totalItems={cursos.length}
          />
        </div>
      )}
    </div>
  );
};

export default CourseGrid;
