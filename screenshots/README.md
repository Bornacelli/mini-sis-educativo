# 📸 Guía para Tomar Capturas de Pantalla

## Capturas Necesarias

Para completar la documentación del proyecto, necesitas tomar 5 capturas de pantalla:

### 1. **dashboard.png** - Dashboard Principal
- Navega a: `http://localhost:3000/`
- Asegúrate de tener algunas matrículas realizadas para ver las métricas
- Captura toda la página con:
  - Métricas de estudiantes, cursos y matrículas
  - Gráfico de barras de matrículas por curso
  - Últimas 5 matrículas realizadas

### 2. **estudiantes.png** - Lista de Estudiantes
- Navega a: `http://localhost:3000/estudiantes`
- Captura la vista con:
  - Barra de búsqueda
  - Grid de tarjetas de estudiantes
  - Paginación al final

### 3. **cursos.png** - Catálogo de Cursos
- Navega a: `http://localhost:3000/cursos`
- Captura la vista con:
  - Barra de búsqueda
  - Grid de tarjetas de cursos con imágenes
  - Información de créditos y dificultad

### 4. **matricular.png** - Proceso de Matrícula
- Navega a: `http://localhost:3000/matricular`
- Captura mostrando:
  - Selector de estudiante (con uno seleccionado)
  - Selector de curso (con uno seleccionado)
  - Botón de "Matricular Estudiante"

### 5. **webhooks.png** - Historial de Webhooks
- Navega a: `http://localhost:3000/historial`
- Click en la pestaña "Webhooks"
- Captura mostrando:
  - Lista de webhooks enviados
  - Estados (éxito/error)
  - Botones "Ver Payload"

## 🛠️ Cómo Tomar las Capturas

### **Opción A: Captura de Pantalla Completa (Windows)**
1. Presiona `Windows + Shift + S`
2. Selecciona el área de la página
3. La captura se copia al portapapeles
4. Pega en Paint y guarda como PNG

### **Opción B: Herramienta del Navegador**
1. Presiona `F12` para abrir DevTools
2. Presiona `Ctrl + Shift + P`
3. Escribe "screenshot"
4. Selecciona "Capture full size screenshot"
5. Se descarga automáticamente

### **Opción C: Extensión de Chrome**
- **Awesome Screenshot**: https://chrome.google.com/webstore
- **Nimbus Screenshot**: https://chrome.google.com/webstore

## 📁 Nombres de Archivo

Guarda las capturas con estos nombres exactos:
```
screenshots/
├── dashboard.png
├── estudiantes.png
├── cursos.png
├── matricular.png
└── webhooks.png
```

## ✅ Después de Tomar las Capturas

Una vez que tengas las 5 imágenes guardadas en la carpeta `screenshots/`, ejecuta:

```bash
git add screenshots/
git commit -m "docs: agregar capturas de pantalla de la aplicación"
git push
```

¡Y listo! Las imágenes aparecerán automáticamente en el README de GitHub.
