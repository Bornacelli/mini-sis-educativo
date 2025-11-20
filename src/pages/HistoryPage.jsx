import { useState } from 'react';
import EnrollmentHistory from '../components/enrollment/EnrollmentHistory';
import WebhookHistory from '../components/webhooks/WebhookHistory';
import Button from '../components/common/Button';
import useEnrollments from '../hooks/useEnrollments';
import { MENSAJES } from '../utils/constants';

/**
 * Página de historial de matrículas y webhooks
 */
const HistoryPage = () => {
  const { matriculas, webhooksHistory, limpiarTodo } = useEnrollments();
  const [vistaActiva, setVistaActiva] = useState('matriculas'); // 'matriculas' o 'webhooks'

  const handleLimpiarDatos = () => {
    if (window.confirm(MENSAJES.CONFIRMAR_LIMPIAR)) {
      limpiarTodo();
      alert(MENSAJES.DATOS_LIMPIADOS);
    }
  };

  // Ordenar matrículas por fecha descendente
  const matriculasOrdenadas = [...matriculas].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Historial</h1>
            <p className="mt-2 text-gray-600">
              Consulta todas las matrículas realizadas y webhooks enviados
            </p>
          </div>
          {matriculas.length > 0 && (
            <Button
              variant="danger"
              onClick={handleLimpiarDatos}
              icon="🗑️"
            >
              Limpiar Todo
            </Button>
          )}
        </div>
      </div>

      {/* Tabs de navegación */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setVistaActiva('matriculas')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              vistaActiva === 'matriculas'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📋 Matrículas ({matriculas.length})
          </button>
          <button
            onClick={() => setVistaActiva('webhooks')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              vistaActiva === 'webhooks'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            📡 Webhooks ({webhooksHistory.length})
          </button>
        </nav>
      </div>

      {/* Contenido según vista activa */}
      <div>
        {vistaActiva === 'matriculas' ? (
          <EnrollmentHistory matriculas={matriculasOrdenadas} />
        ) : (
          <WebhookHistory webhooks={webhooksHistory} />
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
