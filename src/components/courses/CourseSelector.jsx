import CourseCard from './CourseCard';

/**
 * Componente CourseSelector - Selector de curso con grid
 */
const CourseSelector = ({ cursos, cursoSeleccionado, onSeleccionar }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-4">
        Seleccionar Curso *
      </label>

      {cursoSeleccionado && (
        <div className="mb-6 p-4 bg-green-50 border-2 border-green-500 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">
                ✓ Curso Seleccionado: {cursoSeleccionado.nombre}
              </p>
              <p className="text-sm text-gray-600">
                {cursoSeleccionado.creditos} créditos
              </p>
            </div>
            <button
              onClick={() => onSeleccionar(null)}
              className="text-red-600 hover:text-red-800 font-medium"
            >
              Cambiar
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto p-2">
        {cursos.map((curso) => (
          <div key={curso.id} className="transform hover:scale-105 transition-transform">
            <CourseCard
              curso={curso}
              onClick={onSeleccionar}
              seleccionado={cursoSeleccionado?.id === curso.id}
            />
          </div>
        ))}
      </div>

      {cursos.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <div className="text-4xl mb-3">📚</div>
          <p className="text-gray-600">No hay cursos disponibles</p>
        </div>
      )}
    </div>
  );
};

export default CourseSelector;
