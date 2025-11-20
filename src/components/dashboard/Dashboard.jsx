import { Link } from 'react-router-dom';
import MetricsCard from './MetricsCard';
import { formatearFechaHora } from '../../utils/formatters';
import Button from '../common/Button';

/**
 * Componente Dashboard - Panel principal con métricas
 */
const Dashboard = ({
  totalEstudiantes,
  totalCursos,
  totalMatriculas,
  ultimasMatriculas,
  estadisticasCursos
}) => {
  return (
    <div className="space-y-8">
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricsCard
          titulo="Total Estudiantes"
          valor={totalEstudiantes}
          icono="👥"
          color="primary"
          descripcion="Estudiantes registrados"
        />
        <MetricsCard
          titulo="Total Cursos"
          valor={totalCursos}
          icono="📚"
          color="secondary"
          descripcion="Cursos disponibles"
        />
        <MetricsCard
          titulo="Total Matrículas"
          valor={totalMatriculas}
          icono="✏️"
          color="success"
          descripcion="Matrículas realizadas"
        />
      </div>

      {/* Estadísticas por curso */}
      {estadisticasCursos && estadisticasCursos.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            📊 Matrículas por Curso
          </h2>
          <div className="space-y-3">
            {estadisticasCursos.slice(0, 5).map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {stat.nombre}
                  </p>
                </div>
                <div className="ml-4 flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${(stat.cantidad / totalMatriculas) * 100}%`
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700 w-8 text-right">
                    {stat.cantidad}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Últimas matrículas */}
      {ultimasMatriculas && ultimasMatriculas.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              🕐 Últimas Matrículas
            </h2>
            <Link to="/historial">
              <Button variant="ghost" size="sm">
                Ver todas →
              </Button>
            </Link>
          </div>
          <div className="space-y-4">
            {ultimasMatriculas.map((matricula) => (
              <div
                key={matricula.id}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img
                  src={matricula.estudiante.imagen}
                  alt={matricula.estudiante.nombreCompleto}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {matricula.estudiante.nombreCompleto}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    {matricula.curso.nombre}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    {formatearFechaHora(matricula.fecha)}
                  </p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                    ✓ Completada
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Estado vacío */}
      {totalMatriculas === 0 && (
        <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-12 text-center">
          <div className="text-6xl mb-4">🎓</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            ¡Bienvenido al Mini-SIS Educativo!
          </h3>
          <p className="text-gray-600 mb-6">
            Comienza matriculando estudiantes en cursos disponibles
          </p>
          <Link to="/matricular">
            <Button variant="primary" size="lg" icon="✏️">
              Matricular Estudiante
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
