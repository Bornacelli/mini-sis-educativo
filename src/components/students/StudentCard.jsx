import { COLORES_ESTADO } from '../../utils/constants';

/**
 * Componente StudentCard para mostrar información de un estudiante
 */
const StudentCard = ({ estudiante, onClick, seleccionado = false }) => {
  return (
    <div
      onClick={() => onClick?.(estudiante)}
      className={`bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
        seleccionado ? 'border-primary-500 ring-2 ring-primary-200' : 'border-transparent'
      }`}
    >
      <div className="flex items-start space-x-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <img
            src={estudiante.imagen}
            alt={estudiante.nombreCompleto}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-gray-200"
          />
        </div>

        {/* Información */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {estudiante.nombreCompleto}
              </h3>
              <p className="text-sm text-gray-600 truncate">
                {estudiante.email}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
              {estudiante.facultad}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${COLORES_ESTADO[estudiante.estado] || COLORES_ESTADO.Activo}`}>
              {estudiante.estado}
            </span>
          </div>

          {estudiante.telefono && (
            <p className="mt-2 text-xs text-gray-500">
              📞 {estudiante.telefono}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
