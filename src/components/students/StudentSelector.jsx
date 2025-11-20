import { useState } from 'react';
import { buscarEstudiantes } from '../../services/studentService';

/**
 * Componente StudentSelector - Selector de estudiante con búsqueda
 */
const StudentSelector = ({ estudiantes, estudianteSeleccionado, onSeleccionar }) => {
  const [busqueda, setBusqueda] = useState('');
  const [mostrarDropdown, setMostrarDropdown] = useState(false);

  const estudiantesFiltrados = buscarEstudiantes(estudiantes, busqueda);

  const handleSeleccionar = (estudiante) => {
    onSeleccionar(estudiante);
    setBusqueda('');
    setMostrarDropdown(false);
  };

  const handleLimpiar = () => {
    onSeleccionar(null);
    setBusqueda('');
  };

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Seleccionar Estudiante *
      </label>

      {/* Estudiante seleccionado */}
      {estudianteSeleccionado ? (
        <div className="bg-primary-50 border-2 border-primary-500 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={estudianteSeleccionado.imagen}
              alt={estudianteSeleccionado.nombreCompleto}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-gray-900">
                {estudianteSeleccionado.nombreCompleto}
              </p>
              <p className="text-sm text-gray-600">
                {estudianteSeleccionado.email}
              </p>
            </div>
          </div>
          <button
            onClick={handleLimpiar}
            className="text-red-600 hover:text-red-800 font-medium"
          >
            Cambiar
          </button>
        </div>
      ) : (
        <>
          {/* Input de búsqueda */}
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar estudiante por nombre o email..."
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setMostrarDropdown(true);
              }}
              onFocus={() => setMostrarDropdown(true)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none"
            />
            <div className="absolute right-3 top-3 text-gray-400">
              🔍
            </div>
          </div>

          {/* Dropdown de resultados */}
          {mostrarDropdown && busqueda && (
            <div className="absolute z-10 w-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-xl max-h-96 overflow-y-auto">
              {estudiantesFiltrados.length > 0 ? (
                estudiantesFiltrados.slice(0, 10).map((estudiante) => (
                  <button
                    key={estudiante.id}
                    onClick={() => handleSeleccionar(estudiante)}
                    className="w-full px-4 py-3 hover:bg-gray-50 flex items-center space-x-3 border-b border-gray-100 last:border-0 text-left"
                  >
                    <img
                      src={estudiante.imagen}
                      alt={estudiante.nombreCompleto}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {estudiante.nombreCompleto}
                      </p>
                      <p className="text-sm text-gray-600 truncate">
                        {estudiante.email}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-gray-500">
                  No se encontraron estudiantes
                </div>
              )}
            </div>
          )}

          {/* Backdrop para cerrar dropdown */}
          {mostrarDropdown && (
            <div
              className="fixed inset-0 z-0"
              onClick={() => setMostrarDropdown(false)}
            />
          )}
        </>
      )}
    </div>
  );
};

export default StudentSelector;
