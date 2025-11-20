# 🎓 Mini-SIS Educativo

[![React](https://img.shields.io/badge/React-18.3-61dafb?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-6.26-ca4245?style=flat&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-Bornacelli-181717?style=flat&logo=github)](https://github.com/Bornacelli/mini-sis-educativo)

Sistema de Información Estudiantil (Student Information System) desarrollado como prueba técnica para **Edtools**. Una aplicación web completa que simula un sistema de gestión estudiantil con funcionalidades de matrícula y sistema de notificaciones mediante webhooks.

## 📋 Descripción del Proyecto

Mini-SIS Educativo es una aplicación web moderna que permite:
- Visualizar y gestionar estudiantes
- Explorar un catálogo de cursos académicos
- Realizar matrículas de estudiantes en cursos
- Enviar notificaciones automáticas mediante webhooks
- Consultar historial completo de matrículas y webhooks

La aplicación consume APIs públicas (DummyJSON) y transforma los datos en un contexto educativo realista.

## 🛠️ Tecnologías Utilizadas

- **Frontend Framework**: React.js 18.3 con Vite
- **Lenguaje**: JavaScript (ES6+)
- **Estilos**: Tailwind CSS 3.4
- **Routing**: React Router DOM 6.26
- **Estado**: React Hooks (useState, useEffect, useCallback)
- **APIs**: Fetch API nativo
- **Webhooks**: Servicio externo (webhook.site recomendado)
- **Persistencia**: LocalStorage API

## ✨ Características Implementadas

### Funcionalidades Principales ✅

1. **Visualización de Estudiantes**
   - Lista completa de estudiantes desde DummyJSON API
   - Información: nombre, email, facultad, estado
   - Búsqueda y filtrado por nombre/email
   - Diseño responsive con cards

2. **Catálogo de Cursos**
   - 10 cursos transformados desde productos API
   - Información: nombre, descripción, créditos, dificultad
   - Filtrado y búsqueda inteligente
   - Grid responsive con imágenes

3. **Sistema de Matrícula**
   - Selector interactivo de estudiante
   - Selector visual de curso
   - Validación de duplicados
   - Confirmación con animaciones

4. **Webhooks Automáticos**
   - Envío POST al webhook configurado
   - Payload JSON completo
   - Manejo de errores
   - Notificaciones visuales

### Features Bonus Implementados 🎁

1. **Dashboard con Métricas**
   - Total de estudiantes, cursos y matrículas
   - Gráfico de barras de matrículas por curso
   - Últimas 5 matrículas en tiempo real
   - Cards con estadísticas visuales

2. **React Router para Navegación**
   - `/` - Dashboard principal
   - `/estudiantes` - Lista de estudiantes
   - `/cursos` - Catálogo de cursos
   - `/matricular` - Formulario de matrícula
   - `/historial` - Historial completo

3. **Paginación Completa**
   - Estudiantes: 10 por página
   - Cursos: 6 por página
   - Historial: 10 por página
   - Controles: Anterior/Siguiente + números

4. **Persistencia con LocalStorage**
   - Todas las matrículas guardadas
   - Carga automática al iniciar
   - Botón "Limpiar Todo" con confirmación

5. **Historial de Webhooks**
   - Últimos 50 webhooks enviados
   - Timestamp, estudiante, curso, estado
   - Ver payload JSON completo
   - Indicadores de éxito/error

## 📁 Estructura del Proyecto

```
mini-sis-educativo/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── common/           # Componentes reutilizables
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Notification.jsx
│   │   │   └── Pagination.jsx
│   │   ├── students/         # Componentes de estudiantes
│   │   │   ├── StudentCard.jsx
│   │   │   ├── StudentList.jsx
│   │   │   └── StudentSelector.jsx
│   │   ├── courses/          # Componentes de cursos
│   │   │   ├── CourseCard.jsx
│   │   │   ├── CourseGrid.jsx
│   │   │   └── CourseSelector.jsx
│   │   ├── enrollment/       # Componentes de matrícula
│   │   │   ├── EnrollmentForm.jsx
│   │   │   └── EnrollmentHistory.jsx
│   │   ├── dashboard/        # Dashboard
│   │   │   ├── MetricsCard.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── layout/           # Layout principal
│   │   │   ├── Header.jsx
│   │   │   ├── Navigation.jsx
│   │   │   └── Footer.jsx
│   │   └── webhooks/         # Webhooks
│   │       └── WebhookHistory.jsx
│   ├── pages/                # Páginas de la app
│   │   ├── DashboardPage.jsx
│   │   ├── StudentsPage.jsx
│   │   ├── CoursesPage.jsx
│   │   ├── EnrollmentPage.jsx
│   │   └── HistoryPage.jsx
│   ├── services/             # Servicios de API
│   │   ├── api.js
│   │   ├── studentService.js
│   │   ├── courseService.js
│   │   └── webhookService.js
│   ├── hooks/                # Custom Hooks
│   │   ├── useStudents.js
│   │   ├── useCourses.js
│   │   ├── useEnrollments.js
│   │   └── useLocalStorage.js
│   ├── utils/                # Utilidades
│   │   ├── constants.js
│   │   ├── formatters.js
│   │   └── validators.js
│   ├── App.jsx               # Componente principal
│   ├── main.jsx              # Entry point
│   └── index.css             # Estilos globales
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
└── README.md
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18+ y npm instalados
- Git instalado
- Navegador web moderno

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <URL_DEL_REPOSITORIO>
cd mini-sis-educativo
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar Webhook (IMPORTANTE)**

Antes de ejecutar la aplicación, configura tu webhook:

a. Ve a [https://webhook.site](https://webhook.site)
b. Copia tu URL única generada (ejemplo: `https://webhook.site/abc123...`)
c. Abre el archivo `src/services/webhookService.js`
d. Reemplaza la URL en la línea 3:

```javascript
const WEBHOOK_URL = 'https://webhook.site/TU-ID-UNICO-AQUI';
```

**Alternativas a webhook.site:**
- [https://requestbin.com](https://requestbin.com)
- [https://pipedream.com](https://pipedream.com)

4. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

5. **Compilar para producción**
```bash
npm run build
npm run preview
```

## 🔧 Configuración del Webhook

### URL del Webhook Configurado

```
WEBHOOK_URL = https://webhook.site/[TU-ID-ÚNICO]
```

### Verificar Notificaciones

1. Abre tu URL de webhook.site en una pestaña del navegador
2. En la aplicación, realiza una matrícula
3. Verás el payload JSON aparecer en tiempo real en webhook.site

### Formato del Payload

```json
{
  "event": "student.enrolled",
  "studentId": 1,
  "studentName": "John Doe",
  "studentEmail": "john@example.com",
  "courseId": 5,
  "courseName": "Introduction to Programming",
  "courseCredits": 4,
  "timestamp": 1732039921,
  "enrollmentDate": "2024-11-20T10:30:00Z"
}
```

## 💻 Cómo Usar la Aplicación

### 1. Explorar Dashboard
- Vista general con métricas principales
- Últimas matrículas realizadas
- Gráfico de distribución por curso

### 2. Ver Estudiantes
- Navega a "Estudiantes"
- Usa la barra de búsqueda para filtrar
- Haz clic en cualquier estudiante para más detalles

### 3. Explorar Cursos
- Navega a "Cursos"
- Explora el catálogo completo
- Busca por nombre o categoría

### 4. Matricular Estudiante
- Ve a "Matricular"
- Busca y selecciona un estudiante
- Elige un curso del grid
- Haz clic en "Matricular Estudiante"
- Confirma la notificación de éxito
- El webhook se envía automáticamente

### 5. Consultar Historial
- Navega a "Historial"
- Pestaña "Matrículas": todas las matrículas
- Pestaña "Webhooks": historial de webhooks
- Botón "Ver Payload" para detalles JSON

## 🎨 Decisiones Técnicas

### ¿Por qué Vite vs Create React App?

**Vite fue elegido por:**
- ⚡ Inicio instantáneo (< 1 segundo)
- 🔥 Hot Module Replacement ultra rápido
- 📦 Build optimizado con Rollup
- 🎯 Configuración mínima out-of-the-box
- 🚀 Mejor experiencia de desarrollo

### Estrategia de Gestión de Estado

**React Hooks Nativos:**
- `useState` para estado local
- `useEffect` para efectos secundarios
- `useCallback` para memoización de funciones
- Custom Hooks para lógica compartida

**¿Por qué no Redux/Context?**
- Proyecto de escala pequeña-mediana
- Hooks nativos son suficientes
- Menor complejidad y boilerplate
- Más fácil de mantener

### Patrón de Manejo de Errores

```javascript
try {
  // Operación asíncrona
  const data = await fetchAPI(endpoint);
  return data;
} catch (error) {
  console.error('Error:', error);
  throw new Error('Mensaje amigable al usuario');
}
```

- Try-catch en todos los servicios
- Mensajes de error amigables
- Estados de carga visuales
- Fallbacks para datos vacíos

### Arquitectura de Componentes

**Principios aplicados:**
- **Single Responsibility**: Cada componente una función
- **Composición**: Componentes pequeños y reutilizables
- **Props Drilling Limitado**: Custom hooks para estado compartido
- **Separation of Concerns**: Lógica separada de presentación

## 📸 Capturas de Pantalla

> 💡 **Nota**: Para ver instrucciones detalladas sobre cómo tomar y agregar las capturas de pantalla, consulta [`screenshots/README.md`](./screenshots/README.md)

<details>
<summary>📌 <strong>Click para ver las capturas</strong></summary>

<br>

### 🏠 Dashboard Principal
![Dashboard](./screenshots/dashboard.png)
*Vista general con métricas, gráficos y últimas matrículas realizadas*

---

### 👥 Lista de Estudiantes
![Estudiantes](./screenshots/estudiantes.png)
*Grid responsive con búsqueda en tiempo real y paginación*

---

### 📚 Catálogo de Cursos
![Cursos](./screenshots/cursos.png)
*Cards visuales con imágenes, créditos y niveles de dificultad*

---

### ✏️ Proceso de Matrícula
![Matrícula](./screenshots/matricular.png)
*Selectores interactivos de estudiante y curso con validación*

---

### 📡 Historial de Webhooks
![Webhooks](./screenshots/webhooks.png)
*Registro completo con payloads JSON y estados de envío*

</details>

---

## 🔮 Mejoras Futuras

Con más tiempo, se podrían implementar:

### Funcionalidades
- [ ] Autenticación de usuarios con roles
- [ ] Edición de información de estudiantes
- [ ] Cancelación de matrículas
- [ ] Exportación de datos a CSV/PDF
- [ ] Notificaciones en tiempo real con WebSockets
- [ ] Sistema de calificaciones

### Técnicas
- [ ] Migración a TypeScript para mayor seguridad de tipos
- [ ] Tests unitarios con Jest y React Testing Library
- [ ] Tests E2E con Cypress
- [ ] CI/CD con GitHub Actions
- [ ] Backend real con Node.js + Express
- [ ] Base de datos PostgreSQL o MongoDB
- [ ] Internacionalización (i18n)

### UX/UI
- [ ] Modo oscuro
- [ ] Animaciones más avanzadas con Framer Motion
- [ ] PWA para uso offline
- [ ] Accesibilidad mejorada (WCAG 2.1 AA)
- [ ] Tour guiado para nuevos usuarios

## 📦 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo

# Producción
npm run build        # Compilar para producción
npm run preview      # Previsualizar build de producción

# Utilidades
npm run lint         # (si está configurado) Linting
npm run format       # (si está configurado) Formateo
```

## 🐛 Troubleshooting

### El webhook no se envía
- Verifica que la URL en `webhookService.js` sea correcta
- Asegúrate de estar conectado a internet
- Revisa la consola del navegador para errores

### No aparecen estudiantes/cursos
- Verifica tu conexión a internet
- DummyJSON API debe estar disponible
- Revisa la consola para errores de CORS

### Los datos persisten después de refrescar
- Esto es comportamiento esperado (localStorage)
- Usa "Limpiar Todo" en Historial para resetear

### Errores de instalación
```bash
# Limpiar caché y reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 👨‍💻 Desarrollo

### Convenciones de Código
- Nombres de archivos: PascalCase para componentes
- Comentarios JSDoc en funciones principales
- Organización por features (components, services, etc.)

### Commits
- Usar mensajes descriptivos en español
- Formato: `tipo: descripción breve`
- Ejemplos:
  - `feat: agregar sistema de paginación`
  - `fix: corregir error en validación de matrícula`
  - `docs: actualizar README con instrucciones`

## 📄 Licencia

Este proyecto es una prueba técnica para Edtools. Todos los derechos reservados.

## 👤 Autor

Desarrollado con ❤️ como prueba técnica para **Edtools**

---

## ⚠️ Notas Importantes

1. **Webhook Configuration**: No olvides configurar tu webhook URL antes de usar la aplicación
2. **API Pública**: Este proyecto usa DummyJSON, una API pública gratuita
3. **LocalStorage**: Los datos persisten en el navegador, limpia el storage si es necesario
4. **Responsive Design**: Optimizado para desktop, tablet y móvil

## 🙏 Agradecimientos

- **DummyJSON** por la API pública
- **Webhook.site** por el servicio de webhooks
- **Tailwind CSS** por el sistema de diseño
- **Vite** por la experiencia de desarrollo

---

**¿Preguntas o sugerencias?** Abre un issue en el repositorio.

**Tiempo de desarrollo**: ~6 horas
**Fecha**: Noviembre 2024
