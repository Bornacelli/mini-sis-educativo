import { useState } from 'react';
import { formatearFechaHora } from '../../utils/formatters';
import Button from '../common/Button';

/**
 * Componente WebhookHistory - Historial de webhooks enviados
 */
const WebhookHistory = ({ webhooks }) => {
  const [payloadVisible, setPayloadVisible] = useState(null);

  const togglePayload = (index) => {
    setPayloadVisible(payloadVisible === index ? null : index);
  };

  if (webhooks.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <div className="text-6xl mb-4">📡</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No hay webhooks enviados
        </h3>
        <p className="text-gray-600">
          Los webhooks enviados aparecerán aquí
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {webhooks.map((webhook, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md border-l-4 border-primary-500 p-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <span className={`text-2xl ${webhook.success ? '✅' : '❌'}`}>
                  {webhook.success ? '✅' : '❌'}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {webhook.estudiante} → {webhook.curso}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {formatearFechaHora(webhook.timestamp)}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm">
                <span className={`inline-flex items-center px-3 py-1 rounded-full font-medium ${
                  webhook.success
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {webhook.success ? 'Enviado' : 'Error'}
                </span>
                {webhook.status && (
                  <span className="text-gray-600">
                    Status: {webhook.status}
                  </span>
                )}
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => togglePayload(index)}
            >
              {payloadVisible === index ? 'Ocultar' : 'Ver'} Payload
            </Button>
          </div>

          {/* Payload JSON */}
          {payloadVisible === index && webhook.payload && (
            <div className="mt-4 bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-green-400 font-mono">
                {JSON.stringify(webhook.payload, null, 2)}
              </pre>
            </div>
          )}

          {/* Nota para modo no-cors */}
          {webhook.success && webhook.note && (
            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>ℹ️ Nota:</strong> {webhook.note}
              </p>
            </div>
          )}

          {/* Error message */}
          {!webhook.success && webhook.error && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-800">
                <strong>Error:</strong> {webhook.error}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default WebhookHistory;
