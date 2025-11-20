import { formatearCreditos } from '../../utils/formatters';
import { NIVELES_DIFICULTAD } from '../../utils/constants';

/**
 * Componente CourseCard para mostrar información de un curso
 */
const CourseCard = ({ curso, onClick, seleccionado = false }) => {
  const renderEstrellas = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={`text-lg ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div
      onClick={() => onClick?.(curso)}
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
        seleccionado ? 'border-primary-500 ring-2 ring-primary-200' : 'border-transparent'
      }`}
    >
      {/* Imagen del curso */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500">
        <img
          src={curso.imagen}
          alt={curso.nombre}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className="bg-white px-3 py-1 rounded-full text-sm font-semibold text-primary-600">
            {formatearCreditos(curso.creditos)}
          </span>
        </div>
      </div>

      {/* Información del curso */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 h-14">
          {curso.nombre}
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2 h-10">
          {curso.descripcion}
        </p>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-1">Dificultad</p>
            {renderEstrellas(Math.round(curso.dificultad))}
            <p className="text-xs text-gray-600 mt-1 font-medium">
              {NIVELES_DIFICULTAD[Math.round(curso.dificultad)]}
            </p>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary-100 text-secondary-800">
              {curso.categoria}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
