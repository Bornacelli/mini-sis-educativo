import { useState } from 'react';
import StudentCard from './StudentCard';
import Pagination from '../common/Pagination';
import { ITEMS_POR_PAGINA } from '../../utils/constants';

/**
 * Componente StudentList para mostrar lista de estudiantes con paginación
 */
const StudentList = ({ estudiantes, onSeleccionar, estudianteSeleccionado }) => {
  const [paginaActual, setPaginaActual] = useState(1);

  const itemsPorPagina = ITEMS_POR_PAGINA.ESTUDIANTES;
  const totalPaginas = Math.ceil(estudiantes.length / itemsPorPagina);

  // Calcular estudiantes de la página actual
  const indiceInicio = (paginaActual - 1) * itemsPorPagina;
  const indiceFin = indiceInicio + itemsPorPagina;
  const estudiantesPagina = estudiantes.slice(indiceInicio, indiceFin);

  const handleCambioPagina = (nuevaPagina) => {
    setPaginaActual(nuevaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (estudiantes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">👤</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No se encontraron estudiantes
        </h3>
        <p className="text-gray-600">
          Intenta ajustar tu búsqueda o filtros
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Grid de estudiantes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {estudiantesPagina.map(estudiante => (
          <StudentCard
            key={estudiante.id}
            estudiante={estudiante}
            onClick={onSeleccionar}
            seleccionado={estudianteSeleccionado?.id === estudiante.id}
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
            totalItems={estudiantes.length}
          />
        </div>
      )}
    </div>
  );
};

export default StudentList;
