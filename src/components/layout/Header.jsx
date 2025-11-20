import { Link } from 'react-router-dom';

/**
 * Componente Header - Cabecera de la aplicación
 */
const Header = () => {
  return (
    <header className="bg-gradient-to-r from-primary-600 to-secondary-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-90 transition-opacity">
            <div className="bg-white rounded-full p-2 text-3xl">
              🎓
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Mini-SIS Educativo
              </h1>
              <p className="text-sm text-primary-100">
                Sistema de Información Estudiantil
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-4 text-white">
            <div className="text-right">
              <p className="text-sm font-medium">Edtools</p>
              <p className="text-xs text-primary-100">Prueba Técnica</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
