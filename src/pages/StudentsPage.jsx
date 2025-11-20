import { useState } from 'react';
import StudentList from '../components/students/StudentList';
import Loading from '../components/common/Loading';
import useStudents from '../hooks/useStudents';

/**
 * Página de lista de estudiantes
 */
const StudentsPage = () => {
  const { estudiantesFiltrados, cargando, error, buscar, terminoBusqueda } = useStudents();
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState(null);

  if (cargando) {
    return <Loading mensaje="Cargando estudiantes..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Error al cargar estudiantes</h3>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Estudiantes</h1>
        <p className="mt-2 text-gray-600">
          Gestiona y visualiza todos los estudiantes registrados
        </p>
      </div>

      {/* Barra de búsqueda */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar por nombre, email o facultad..."
            value={terminoBusqueda}
            onChange={(e) => buscar(e.target.value)}
            className="w-full px-4 py-3 pl-12 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none"
          />
          <div className="absolute left-4 top-3.5 text-gray-400 text-xl">
            🔍
          </div>
          {terminoBusqueda && (
            <button
              onClick={() => buscar('')}
              className="absolute right-4 top-3 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>
        <p className="mt-2 text-sm text-gray-600">
          {estudiantesFiltrados.length} estudiante{estudiantesFiltrados.length !== 1 ? 's' : ''} encontrado{estudiantesFiltrados.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Lista de estudiantes */}
      <StudentList
        estudiantes={estudiantesFiltrados}
        onSeleccionar={setEstudianteSeleccionado}
        estudianteSeleccionado={estudianteSeleccionado}
      />
    </div>
  );
};

export default StudentsPage;
