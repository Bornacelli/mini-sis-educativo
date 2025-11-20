import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import DashboardPage from './pages/DashboardPage';
import StudentsPage from './pages/StudentsPage';
import CoursesPage from './pages/CoursesPage';
import EnrollmentPage from './pages/EnrollmentPage';
import HistoryPage from './pages/HistoryPage';

/**
 * Componente principal de la aplicación
 */
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Header */}
        <Header />

        {/* Navegación */}
        <Navigation />

        {/* Contenido principal */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/estudiantes" element={<StudentsPage />} />
            <Route path="/cursos" element={<CoursesPage />} />
            <Route path="/matricular" element={<EnrollmentPage />} />
            <Route path="/historial" element={<HistoryPage />} />

            {/* Ruta 404 */}
            <Route
              path="*"
              element={
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Página no encontrada
                  </h1>
                  <p className="text-gray-600">
                    La página que buscas no existe
                  </p>
                </div>
              }
            />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
