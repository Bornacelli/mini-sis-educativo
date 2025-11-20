import Dashboard from '../components/dashboard/Dashboard';
import Loading from '../components/common/Loading';
import useStudents from '../hooks/useStudents';
import useCourses from '../hooks/useCourses';
import useEnrollments from '../hooks/useEnrollments';

/**
 * Página principal del Dashboard
 */
const DashboardPage = () => {
  const { estudiantes, cargando: cargandoEstudiantes } = useStudents();
  const { cursos, cargando: cargandoCursos } = useCourses();
  const { obtenerUltimasMatriculas, obtenerEstadisticasPorCurso, totalMatriculas } = useEnrollments();

  const cargando = cargandoEstudiantes || cargandoCursos;

  if (cargando) {
    return <Loading mensaje="Cargando dashboard..." />;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Resumen general del sistema de información estudiantil
        </p>
      </div>

      <Dashboard
        totalEstudiantes={estudiantes.length}
        totalCursos={cursos.length}
        totalMatriculas={totalMatriculas}
        ultimasMatriculas={obtenerUltimasMatriculas()}
        estadisticasCursos={obtenerEstadisticasPorCurso()}
      />
    </div>
  );
};

export default DashboardPage;
