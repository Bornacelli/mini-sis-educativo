import { useState } from 'react';
import StudentSelector from '../students/StudentSelector';
import CourseSelector from '../courses/CourseSelector';
import Button from '../common/Button';
import Notification from '../common/Notification';

/**
 * Componente EnrollmentForm - Formulario de matrícula
 */
const EnrollmentForm = ({ estudiantes, cursos, onMatricular }) => {
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState(null);
  const [cursoSeleccionado, setCursoSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [notificacion, setNotificacion] = useState({ visible: false, tipo: 'info', mensaje: '' });

  const mostrarNotificacion = (tipo, mensaje) => {
    setNotificacion({ visible: true, tipo, mensaje });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!estudianteSeleccionado || !cursoSeleccionado) {
      mostrarNotificacion('warning', 'Por favor, selecciona un estudiante y un curso');
      return;
    }

    setCargando(true);

    try {
      const resultado = await onMatricular(estudianteSeleccionado, cursoSeleccionado);

      if (resultado.success) {
        mostrarNotificacion('success', resultado.mensaje);
        // Limpiar selección
        setEstudianteSeleccionado(null);
        setCursoSeleccionado(null);
      } else {
        mostrarNotificacion('error', resultado.mensaje);
      }
    } catch (error) {
      mostrarNotificacion('error', 'Error inesperado al matricular');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <Notification
        tipo={notificacion.tipo}
        mensaje={notificacion.mensaje}
        visible={notificacion.visible}
        onClose={() => setNotificacion({ ...notificacion, visible: false })}
      />

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Selector de Estudiante */}
        <div>
          <StudentSelector
            estudiantes={estudiantes}
            estudianteSeleccionado={estudianteSeleccionado}
            onSeleccionar={setEstudianteSeleccionado}
          />
        </div>

        {/* Selector de Curso */}
        <div>
          <CourseSelector
            cursos={cursos}
            cursoSeleccionado={cursoSeleccionado}
            onSeleccionar={setCursoSeleccionado}
          />
        </div>

        {/* Botón de Matrícula */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setEstudianteSeleccionado(null);
              setCursoSeleccionado(null);
            }}
            disabled={!estudianteSeleccionado && !cursoSeleccionado}
          >
            Limpiar
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={cargando}
            disabled={!estudianteSeleccionado || !cursoSeleccionado}
            icon="✏️"
          >
            Matricular Estudiante
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EnrollmentForm;
