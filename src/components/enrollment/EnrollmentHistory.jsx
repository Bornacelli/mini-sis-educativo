import { useState } from 'react';
import { formatearFechaHora, formatearCreditos } from '../../utils/formatters';
import Pagination from '../common/Pagination';
import { ITEMS_POR_PAGINA } from '../../utils/constants';

/**
 * Componente EnrollmentHistory - Historial de matrículas
 */
const EnrollmentHistory = ({ matriculas }) => {
  const [paginaActual, setPaginaActual] = useState(1);

  const itemsPorPagina = ITEMS_POR_PAGINA.HISTORIAL;
  const totalPaginas = Math.ceil(matriculas.length / itemsPorPagina);

  const indiceInicio = (paginaActual - 1) * itemsPorPagina;
  const indiceFin = indiceInicio + itemsPorPagina;
  const matriculasPagina = matriculas.slice(indiceInicio, indiceFin);

  if (matriculas.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <div className="text-6xl mb-4">📋</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No hay matrículas registradas
        </h3>
        <p className="text-gray-600">
          Las matrículas realizadas aparecerán aquí
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Tabla desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estudiante
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Curso
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Créditos
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Facultad
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fecha
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {matriculasPagina.map((matricula) => (
              <tr key={matricula.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img
                      src={matricula.estudiante.imagen}
                      alt={matricula.estudiante.nombreCompleto}
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {matricula.estudiante.nombreCompleto}
                      </div>
                      <div className="text-sm text-gray-500">
                        {matricula.estudiante.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 font-medium">
                    {matricula.curso.nombre}
                  </div>
                  <div className="text-sm text-gray-500">
                    {matricula.curso.categoria}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-100 text-primary-800">
                    {formatearCreditos(matricula.curso.creditos)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {matricula.estudiante.facultad}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatearFechaHora(matricula.fecha)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards móviles */}
      <div className="md:hidden space-y-4">
        {matriculasPagina.map((matricula) => (
          <div key={matricula.id} className="bg-white rounded-lg shadow p-4 border border-gray-200">
            <div className="flex items-start space-x-3 mb-3">
              <img
                src={matricula.estudiante.imagen}
                alt={matricula.estudiante.nombreCompleto}
                className="h-12 w-12 rounded-full"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {matricula.estudiante.nombreCompleto}
                </h3>
                <p className="text-sm text-gray-600">
                  {matricula.estudiante.email}
                </p>
              </div>
            </div>
            <div className="border-t pt-3 space-y-2">
              <div>
                <span className="text-xs text-gray-500">Curso:</span>
                <p className="font-medium text-gray-900">{matricula.curso.nombre}</p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
                  {formatearCreditos(matricula.curso.creditos)}
                </span>
                <span className="text-xs text-gray-500">
                  {formatearFechaHora(matricula.fecha)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación */}
      {totalPaginas > 1 && (
        <div className="mt-6">
          <Pagination
            paginaActual={paginaActual}
            totalPaginas={totalPaginas}
            onCambioPagina={setPaginaActual}
            itemsPorPagina={itemsPorPagina}
            totalItems={matriculas.length}
          />
        </div>
      )}
    </div>
  );
};

export default EnrollmentHistory;
