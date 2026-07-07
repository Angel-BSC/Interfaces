# Sistema Becas - Prototipo de Frontend

Prototipo de interfaz para un sistema de gestión de becas y ayudas económicas. Es un frontend estático que muestra:

- Página de inicio de sesión
- Panel de administrador
- Panel de estudiante
- Formulario de postulación de ayudas

## Archivos

- `index.html`: Login
- `admin.html`: Dashboard de administrador
- `student.html`: Panel del estudiante
- `styles.css`: Estilos generales
- `app.js`: Lógica de navegación y demostración

## Credenciales de prueba

- Estudiante: `estudiante` / `beca123`
- Administrador: `admin` / `admin123`

## Ideas para siguientes interfaces

1. Página de perfil de estudiante con historial de solicitudes, datos personales y estado actualizado.
2. Panel de aprobación del administrador con búsqueda, filtros por carrera, tipo de ayuda y estado.
3. Módulo de documentos para subir comprobantes, constancias, notas y otros archivos requeridos.
4. Página de reportes y estadísticas con gráficos, totales de ayudas entregadas y comparativos por semestre.
5. Sección de notificaciones y mensajes internos para avisos de estatus, rechazos o solicitudes de información.
6. Página de configuración de convocatorias para abrir y cerrar períodos de postulación.
7. Área de requerimientos para definir criterios de elegibilidad y documentación obligatoria.
8. Vista de historial de pagos y apoyos otorgados para el estudiante.

## Páginas generadas en este prototipo

- `index.html` — Inicio de sesión
- `admin.html` — Panel principal administrador
- `admin_approvals.html` — Revisión y aprobación de solicitudes
- `student.html` — Panel principal estudiante
- `profile.html` — Perfil del estudiante y historial de solicitudes
- `documents.html` — Subir documentos (simulado)
- `payments.html` — Historial de pagos y apoyos
- `notifications.html` — Notificaciones y mensajes del sistema
- `reports.html` — Reportes y estadísticas (simulado)
- `convocatorias.html` — Gestión de convocatorias (simulado)
- `requisitos.html` — Gestión de requisitos y elegibilidad

## Cómo probar localmente

1. Abre `index.html` en tu navegador (doble click o `Abrir con > navegador`).
2. Usa las credenciales de prueba para navegar:
	- Estudiante: `estudiante` / `beca123` → redirige a `student.html`.
	- Administrador: `admin` / `admin123` → redirige a `admin.html`.
3. Desde los paneles utiliza la navegación en la cabecera para abrir las páginas generadas.

> Nota: Este es un prototipo de frontend sin backend. Todas las acciones (subir archivos, crear convocatorias, enviar postulaciones) están simuladas y no persisten datos.
