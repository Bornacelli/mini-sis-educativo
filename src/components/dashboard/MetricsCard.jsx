/**
 * Componente MetricsCard para mostrar métricas en el dashboard
 */
const MetricsCard = ({ titulo, valor, icono, color = 'primary', descripcion }) => {
  const colores = {
    primary: 'bg-primary-500',
    secondary: 'bg-secondary-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
            {titulo}
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {valor}
          </p>
          {descripcion && (
            <p className="mt-2 text-sm text-gray-500">
              {descripcion}
            </p>
          )}
        </div>
        <div className={`${colores[color]} rounded-full p-4 text-white text-3xl`}>
          {icono}
        </div>
      </div>
    </div>
  );
};

export default MetricsCard;
