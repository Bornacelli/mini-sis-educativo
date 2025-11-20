/**
 * Componente Card reutilizable para mostrar contenido en tarjetas
 */
const Card = ({
  children,
  title,
  subtitle,
  className = '',
  padding = true,
  hover = false,
  onClick
}) => {
  const baseStyles = 'bg-white rounded-lg shadow-md overflow-hidden';
  const hoverStyles = hover ? 'hover:shadow-xl transition-shadow duration-300 cursor-pointer' : '';
  const paddingStyles = padding ? 'p-6' : '';

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {(title || subtitle) && (
        <div className={`${paddingStyles} ${!padding && 'p-6'} border-b border-gray-200`}>
          {title && (
            <h3 className="text-lg font-semibold text-gray-900">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="mt-1 text-sm text-gray-600">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className={paddingStyles}>
        {children}
      </div>
    </div>
  );
};

export default Card;
