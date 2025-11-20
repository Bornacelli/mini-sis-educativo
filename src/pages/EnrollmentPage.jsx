import EnrollmentForm from '../components/enrollment/EnrollmentForm';
import Loading from '../components/common/Loading';
import useStudents from '../hooks/useStudents';
import useCourses from '../hooks/useCourses';
import useEnrollments from '../hooks/useEnrollments';

/**
 * Página de matrícula de estudiantes
 */
const EnrollmentPage = () => {
  const { estudiantes, cargando: cargandoEstudiantes, error: errorEstudiantes } = useStudents();
  const { cursos, cargando: cargandoCursos, error: errorCursos } = useCourses();
  const { matricularEstudiante } = useEnrollments();

  const cargando = cargandoEstudiantes || cargandoCursos;
  const error = errorEstudiantes || errorCursos;

  if (cargando) {
    return <Loading mensaje="Cargando datos..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Error al cargar datos</h3>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Matricular Estudiante</h1>
        <p className="mt-2 text-gray-600">
          Selecciona un estudiante y un curso para realizar la matrícula
        </p>
      </div>

      {/* Información importante */}
      <div className="mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <div className="flex">
          <div className="flex-shrink-0">
            <span className="text-2xl">ℹ️</span>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Instrucciones</h3>
            <div className="mt-2 text-sm text-blue-700">
              <ul className="list-disc list-inside space-y-1">
                <li>Busca y selecciona un estudiante de la lista</li>
                <li>Elige un curso del catálogo disponible</li>
                <li>Haz clic en "Matricular Estudiante" para confirmar</li>
                <li>Se enviará automáticamente una notificación webhook</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Formulario de matrícula */}
      <EnrollmentForm
        estudiantes={estudiantes}
        cursos={cursos}
        onMatricular={matricularEstudiante}
      />
    </div>
  );
};

export default EnrollmentPage;
