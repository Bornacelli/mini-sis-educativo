/**
 * Componente Footer - Pie de página
 */
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Mini-SIS Educativo</h3>
            <p className="text-gray-400 text-sm">
              Sistema de Información Estudiantil desarrollado como prueba técnica para Edtools.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Tecnologías</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>⚛️ React.js + Vite</li>
              <li>🎨 Tailwind CSS</li>
              <li>🔗 React Router</li>
              <li>📡 Fetch API</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Funcionalidades</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>✓ Gestión de Estudiantes</li>
              <li>✓ Catálogo de Cursos</li>
              <li>✓ Sistema de Matrícula</li>
              <li>✓ Notificaciones Webhook</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Mini-SIS Educativo. Desarrollado con ❤️ para Edtools.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
