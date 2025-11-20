import { useEffect } from 'react';

/**
 * Componente Notification para mostrar mensajes tipo toast
 */
const Notification = ({ tipo = 'info', mensaje, visible, onClose, duracion = 5000 }) => {
  useEffect(() => {
    if (visible && duracion > 0) {
      const timer = setTimeout(() => {
        onClose?.();
      }, duracion);

      return () => clearTimeout(timer);
    }
  }, [visible, duracion, onClose]);

  if (!visible) return null;

  const tipos = {
    success: {
      bg: 'bg-green-50 border-green-500',
      icon: '✅',
      iconColor: 'text-green-500',
      textColor: 'text-green-800'
    },
    error: {
      bg: 'bg-red-50 border-red-500',
      icon: '❌',
      iconColor: 'text-red-500',
      textColor: 'text-red-800'
    },
    warning: {
      bg: 'bg-yellow-50 border-yellow-500',
      icon: '⚠️',
      iconColor: 'text-yellow-500',
      textColor: 'text-yellow-800'
    },
    info: {
      bg: 'bg-blue-50 border-blue-500',
      icon: 'ℹ️',
      iconColor: 'text-blue-500',
      textColor: 'text-blue-800'
    }
  };

  const config = tipos[tipo] || tipos.info;

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
      <div className={`${config.bg} border-l-4 rounded-lg shadow-lg p-4 max-w-md flex items-start space-x-3`}>
        <span className="text-2xl flex-shrink-0">{config.icon}</span>
        <div className="flex-1">
          <p className={`${config.textColor} font-medium`}>{mensaje}</p>
        </div>
        <button
          onClick={onClose}
          className={`${config.textColor} hover:opacity-70 transition-opacity flex-shrink-0`}
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Notification;
