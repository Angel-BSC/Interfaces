# Sistema Becas - Gestión de Ayudas Económicas

Aplicación React profesional y funcional para la gestión de becas y ayudas económicas. Prototipo con rutas completas, autenticación, y persistencia en localStorage.

## 🚀 Características

✅ **Autenticación robusta** - Login con validación, rutas protegidas  
✅ **Dashboard inteligente** - Panel adaptativo para estudiante y admin  
✅ **Solicitudes completas** - CRUD funcional de postulaciones de becas  
✅ **Gestión administrativa** - Aprobación, filtros, reportes  
✅ **Documentos** - Carga con drag & drop (simulada)  
✅ **Pagos y notificaciones** - Historial de transacciones  
✅ **Diseño moderno** - Tailwind CSS, componentes reutilizables, animaciones  
✅ **Responsive** - Mobile-first, funciona en todos los dispositivos  
✅ **Dark mode ready** - Estructura lista para tema oscuro  

## 🛠️ Tecnologías

- **Frontend:** React 18 + Vite
- **Routing:** React Router v6
- **State Management:** Zustand
- **Estilos:** Tailwind CSS
- **Iconos:** Lucide React
- **Notificaciones:** React Toastify
- **Validación:** Nativa con feedback
- **Persistencia:** localStorage

## 📦 Instalación

### Requisitos previos
- Node.js 16+ y npm

### Pasos

```bash
# 1. Navega al directorio del proyecto
cd react-project

# 2. Instala dependencias
npm install

# 3. Inicia el servidor de desarrollo
npm run dev

# 4. Abre tu navegador
# El proyecto se abrirá automáticamente en http://localhost:5173
```

## 🔐 Credenciales de prueba

**Estudiante:**
- Usuario: `estudiante`
- Contraseña: `beca123`

**Administrador:**
- Usuario: `admin`
- Contraseña: `admin123`

## 📱 Estructura del proyecto

```
react-project/
├── src/
│   ├── components/
│   │   ├── Layout.jsx           # Layout con navbar y sidebar
│   │   ├── Navbar.jsx           # Barra de navegación superior
│   │   ├── Sidebar.jsx          # Menú lateral responsivo
│   │   ├── ProtectedRoute.jsx   # Rutas protegidas
│   │   ├── ApplicationCard.jsx  # Tarjeta de solicitud
│   │   ├── StatCard.jsx         # Card de estadísticas
│   │   └── ...
│   ├── pages/
│   │   ├── Login.jsx            # Página de autenticación
│   │   ├── student/
│   │   │   ├── Dashboard.jsx    # Panel principal estudiante
│   │   │   ├── Applications.jsx # Gestión de solicitudes
│   │   │   ├── Profile.jsx      # Perfil del estudiante
│   │   │   ├── Documents.jsx    # Carga de documentos
│   │   │   └── Payments.jsx     # Historial de pagos
│   │   └── admin/
│   │       ├── Dashboard.jsx    # Panel principal admin
│   │       ├── Approvals.jsx    # Aprobación de solicitudes
│   │       ├── Convocatorias.jsx # Gestión de convocatorias
│   │       ├── Requisitos.jsx   # Gestión de requisitos
│   │       └── Reports.jsx      # Reportes y estadísticas
│   ├── stores/
│   │   └── index.js             # Zustand stores (auth, apps, etc)
│   ├── App.jsx                  # Componente raíz
│   ├── main.jsx                 # Punto de entrada
│   └── index.css                # Estilos globales
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Funcionalidades principales

### Para Estudiantes
- ✅ Ver dashboard con estadísticas personales
- ✅ Crear nuevas solicitudes de becas
- ✅ Editar y eliminar solicitudes propias
- ✅ Ver estado de solicitudes (en revisión, aprobada, rechazada)
- ✅ Subir documentos (simulado con drag & drop)
- ✅ Consultar historial de pagos
- ✅ Ver perfil personal y estadísticas

### Para Administradores
- ✅ Dashboard con KPIs y métricas globales
- ✅ Tabla de solicitudes con filtros avanzados (programa, tipo, estado, búsqueda)
- ✅ Aprobar/rechazar solicitudes con un clic
- ✅ Crear y editar convocatorias
- ✅ Definir requisitos por tipo de ayuda
- ✅ Ver reportes con gráficos y estadísticas
- ✅ Tasas de aprobación por programa y tipo de ayuda

## 💾 Persistencia de datos

Todos los datos se guardan automáticamente en **localStorage** del navegador:
- `user` - Información del usuario autenticado
- `applications` - Solicitudes de becas
- `documents` - Documentos cargados
- `payments` - Historial de pagos
- `convocatorias` - Períodos de postulación
- `notifications` - Notificaciones del sistema

**Nota:** Los datos se pierden al limpiar el historial del navegador. Para persistencia real, se necesita un backend con base de datos.

## 🎨 Diseño y UX

- **Paleta de colores:** Azul profesional (#3b82f6), púrpura (gradientes), grises neutros
- **Tipografía:** Inter (system-ui sans-serif)
- **Espaciado:** Escala modular consistente
- **Componentes:** Card, botones, inputs, badges de estado, tablas responsivas
- **Animaciones:** Transiciones suaves, hover effects, transforms
- **Modo oscuro:** Estructura lista (agnóstica de colores)

## 🚀 Build para producción

```bash
npm run build
npm run preview
```

Esto genera una carpeta `dist/` lista para desplegar en cualquier servidor estático.

## 🔮 Mejoras futuras

- [ ] Integración de Chart.js para gráficos avanzados en reportes
- [ ] API REST backend con autenticación JWT
- [ ] Base de datos (PostgreSQL/MongoDB)
- [ ] Exportar reportes a PDF/Excel
- [ ] Sistema de notificaciones en tiempo real
- [ ] Email notifications
- [ ] Modo oscuro toggle
- [ ] Internacionalización (i18n)
- [ ] 2FA (Two-factor authentication)
- [ ] Búsqueda avanzada con ElasticSearch
- [ ] Tests unitarios e integración (Vitest, React Testing Library)
- [ ] Integración con Google Drive/OneDrive para documentos
- [ ] Sistema de roles y permisos granulares
- [ ] Auditoría y logging

## 🤝 Contribución

Este es un proyecto de prototipo. Para sugerencias o mejoras, contacta al equipo de desarrollo.

## 📝 Licencia

Proyecto desarrollado para ULEAM (Universidad Laica Eloy Alfaro de Manabí).

---

**Desarrollado con ❤️ usando React + Vite + Tailwind CSS**

¿Preguntas? Consulta la documentación de las tecnologías utilizadas:
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://zustand-demo.vercel.app/)
- [React Router](https://reactrouter.com)
