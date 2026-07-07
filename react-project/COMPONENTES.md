# 📑 Índice de componentes y páginas - Sistema Becas

## Estructura de archivos

### 🏠 Componentes reutilizables (`src/components/`)

#### `Layout.jsx`
**Descripción:** Componente envolvente principal que contiene navbar y sidebar.
**Props:** `children`
**Uso:** Envuelve todas las páginas de usuario autenticado
```jsx
<Layout>
  <YourPageContent />
</Layout>
```

#### `Navbar.jsx`
**Descripción:** Barra de navegación superior con logo, user info y botón logout.
**Props:** `toggleSidebar` (función)
**Features:** 
- Logo y nombre de app
- Nombre de usuario
- Botón cerrar sesión
- Responsive (hidden en mobile)

#### `Sidebar.jsx`
**Descripción:** Menú lateral con navegación. Cambia según rol (student/admin).
**Props:** `isOpen`, `onClose`
**Features:**
- Menú diferenciado por rol
- Active link highlight
- Colapsable en mobile
- Info de usuario

#### `ProtectedRoute.jsx`
**Descripción:** HOC que protege rutas según autenticación y rol.
**Props:** `requiredRole`, `children`
**Behavior:** Redirige a login si no está autenticado
```jsx
<Route path="/student/*" element={<ProtectedRoute requiredRole="student" />}>
  <Route index element={<Dashboard />} />
</Route>
```

#### `ApplicationCard.jsx`
**Descripción:** Card reutilizable para mostrar solicitud de beca.
**Props:** 
- `app` (object)
- `onEdit` (function)
- `onDelete` (function)
- `role` (string: 'student' | 'admin')

**Muestra:** Tipo de ayuda, programa, promedio, fecha, estado, acciones

#### `StatCard.jsx`
**Descripción:** Card para mostrar una métrica/estadística.
**Props:**
- `icon` (componente lucide)
- `title` (string)
- `value` (string|number)
- `color` (string: 'blue'|'green'|'purple'|'orange')

**Ejemplo:**
```jsx
<StatCard icon={FileText} title="Solicitudes" value={24} color="blue" />
```

---

### 📄 Páginas (`src/pages/`)

#### **Autenticación**

##### `Login.jsx`
- **Ruta:** `/login`
- **Acceso:** Público (sin auth)
- **Funciones:**
  - Input validado de usuario y contraseña
  - Toggle show/hide password
  - Botones de demostración rápida
  - Validación de credenciales
  - Redirección según rol
  - Toast notificaciones

---

#### **Estudiante** (`src/pages/student/`)

##### `Dashboard.jsx`
- **Ruta:** `/student`
- **Funciones:**
  - Widget de bienvenida
  - 4 tarjetas estadísticas (solicitudes, aprobadas, pagos, semestre)
  - Últimas 3 solicitudes recientes
  - Información del estudiante

##### `Applications.jsx`
- **Ruta:** `/student/applications`
- **Funciones:**
  - Formulario para crear solicitud (programa, tipo, semestre, GPA, ingresos, motivación)
  - CRUD completo (crear, listar, editar, eliminar)
  - Validación de campos
  - Toast notificaciones
  - ApplicationCards con acciones

##### `Profile.jsx`
- **Ruta:** `/student/profile`
- **Funciones:**
  - Datos personales (nombre, email, usuario, rol)
  - 3 cards de estadísticas (total, aprobadas, en revisión)
  - Tabla con historial de solicitudes
  - Estados visuales (approved, pending, rejected)

##### `Documents.jsx`
- **Ruta:** `/student/documents`
- **Funciones:**
  - Área drag & drop para subir archivos
  - Validación de archivos
  - Lista de documentos cargados
  - Información de tamaño y fecha
  - Botón eliminar documento

##### `Payments.jsx`
- **Ruta:** `/student/payments`
- **Funciones:**
  - 3 tarjetas de resumen (monto total, pagos recibidos, promedio)
  - Tabla detallada de pagos
  - Botón descargar comprobante (simulado)
  - Estado visual de pagos

---

#### **Administrador** (`src/pages/admin/`)

##### `Dashboard.jsx`
- **Ruta:** `/admin`
- **Funciones:**
  - 4 tarjetas de KPI (total, aprobadas, en revisión, rechazadas)
  - Card de tasa de aprobación con gráfico circular
  - Card de acciones pendientes
  - Últimas 3 solicitudes
  - Vista general del sistema

##### `Approvals.jsx`
- **Ruta:** `/admin/approvals`
- **Funciones:**
  - 4 filtros (programa, tipo, estado, búsqueda)
  - Tabla de solicitudes con 6 columnas
  - Botones aprobar/rechazar en línea
  - Estados visuales
  - Contador de resultados

##### `Convocatorias.jsx`
- **Ruta:** `/admin/convocatorias`
- **Funciones:**
  - Crear convocatoria (título, fecha inicio, fecha fin, estado)
  - Editar convocatoria
  - Eliminar convocatoria
  - Validación de fechas
  - Cards con información completa

##### `Requisitos.jsx`
- **Ruta:** `/admin/requisitos`
- **Funciones:**
  - CRUD de requisitos por tipo de ayuda
  - Textarea multiline para requisitos
  - Cards en grid
  - Botones editar/eliminar
  - Lista visual de requisitos

##### `Reports.jsx`
- **Ruta:** `/admin/reports`
- **Funciones:**
  - 4 tarjetas de estadísticas
  - Gráfico de barras por programa
  - Gráfico de barras por tipo de ayuda
  - Distribución circular por estado
  - Cálculos en tiempo real desde datos

---

### 🏪 State Management (`src/stores/index.js`)

Usamos **Zustand** para gestionar estado global con localStorage.

#### `useAuthStore`
```javascript
{
  user: { id, username, name, role, email },
  isAuthenticated: boolean,
  login(username, password): user | null,
  logout(): void
}
```

#### `useApplicationStore`
```javascript
{
  applications: array,
  addApplication(app): newApp,
  updateApplication(id, updates): void,
  deleteApplication(id): void,
  getStudentApplications(studentId): array
}
```

#### `useNotificationStore`
```javascript
{
  notifications: array,
  addNotification(notif): void,
  removeNotification(id): void
}
```

#### `useConvocatoriaStore`
```javascript
{
  convocatorias: array,
  addConvocatoria(conv): newConv,
  updateConvocatoria(id, updates): void
}
```

#### `useDocumentStore`
```javascript
{
  documents: array,
  addDocument(doc): newDoc,
  getStudentDocuments(studentId): array
}
```

#### `usePaymentStore`
```javascript
{
  payments: array,
  getStudentPayments(studentId): array
}
```

---

### 🎨 Estilos (`src/index.css`)

- **Tailwind directives:** `@tailwind base/components/utilities`
- **Clases reutilizables:**
  - `.btn-primary` - Botón azul principal
  - `.btn-secondary` - Botón gris
  - `.btn-danger` - Botón rojo
  - `.card` - Contenedor con estilos
  - `.input-field` - Input con estilos
  - `.status-badge` - Badge de estado
  - `.status-approved` - Verde (aprobado)
  - `.status-pending` - Amarillo (pendiente)
  - `.status-rejected` - Rojo (rechazado)

---

### ⚙️ Configuración

#### `vite.config.js`
- Plugin React
- Puerto: 5173
- Auto-open en navegador

#### `tailwind.config.js`
- Tema personalizado (colores primary/secondary)
- Plugin de formularios

#### `postcss.config.js`
- Tailwind CSS
- Autoprefixer

#### `package.json`
- Scripts: dev, build, preview
- 13 dependencias principales

---

## 🔄 Flujo de datos

```
User Login
  ↓
useAuthStore.login()
  ↓
localStorage save (user)
  ↓
Navigate to /student or /admin
  ↓
ProtectedRoute checks
  ↓
Show Dashboard
  ↓
Load data from stores (from localStorage)
  ↓
Display components with real-time calculations
  ↓
CRUD actions update stores
  ↓
localStorage auto-sync
```

---

## 📊 Mapa mental de rutas

```
/
├── /login (público)
│
├── /student (protegido)
│   ├── / (dashboard)
│   ├── /applications
│   ├── /profile
│   ├── /documents
│   └── /payments
│
└── /admin (protegido)
    ├── / (dashboard)
    ├── /approvals
    ├── /convocatorias
    ├── /requisitos
    └── /reports
```

---

## 🎯 Patrón de uso típico

```javascript
// 1. Importar componentes
import Layout from './components/Layout'
import { useAuthStore, useApplicationStore } from './stores'

// 2. Componente funcional con hooks
export default function MiPagina() {
  const user = useAuthStore(state => state.user)
  const apps = useApplicationStore(state => state.applications)
  const addApp = useApplicationStore(state => state.addApplication)

  // 3. Handlers
  const handleCreate = (data) => {
    addApp({ ...data, studentId: user.id })
    toast.success('¡Creado!')
  }

  // 4. Render
  return (
    <Layout>
      <h1>Mi Página</h1>
      {/* Content */}
    </Layout>
  )
}
```

---

## 🚀 Para agregar una nueva página

1. Crear archivo en `src/pages/[role]/NuevaPagina.jsx`
2. Importar componentes necesarios
3. Usar `Layout` como envoltorio
4. Agregar ruta en `App.jsx`
5. Agregar link en `Sidebar.jsx`

**Ejemplo:**
```jsx
// src/pages/student/NuevaPagina.jsx
import Layout from '../../components/Layout'

export default function NuevaPagina() {
  return (
    <Layout>
      <h1 className="section-title">Mi Nueva Página</h1>
      {/* Content */}
    </Layout>
  )
}
```

---

**Última actualización:** 2026-07-04
**Versión:** 1.0.0
