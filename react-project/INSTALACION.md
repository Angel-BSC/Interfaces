# 🚀 Guía de Instalación - Sistema Becas (Windows)

## Paso 1: Instalar Node.js

1. Descarga el instalador LTS desde: https://nodejs.org/
2. Ejecuta el instalador y sigue los pasos
3. Asegúrate de seleccionar "Add to PATH"
4. Reinicia PowerShell/CMD

### Verificar instalación
```powershell
node --version
npm --version
```

Deberían mostrar versiones (v16+ y npm 8+)

---

## Paso 2: Navegar al proyecto

```powershell
cd "c:\Users\Administrator\Desktop\Interfaces\react-project"
```

---

## Paso 3: Instalar dependencias

```powershell
npm install
```

Esto descargará e instalará todas las librerías necesarias (~500MB).
Tardará 3-5 minutos la primera vez.

---

## Paso 4: Ejecutar en desarrollo

```powershell
npm run dev
```

Deberías ver algo como:
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Abre tu navegador en http://localhost:5173/

---

## 🔐 Credenciales

**Estudiante:**
```
Usuario: estudiante
Contraseña: beca123
```

**Administrador:**
```
Usuario: admin
Contraseña: admin123
```

---

## 📝 Comandos útiles

```powershell
# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview

# Limpiar cache (si hay problemas)
rmdir /s node_modules
npm install
```

---

## 🐛 Troubleshooting

### "npm: El término 'npm' no se reconoce..."
- Node.js no está en PATH
- Reinicia PowerShell después de instalar Node.js

### Puerto 5173 en uso
```powershell
# En vite.config.js, cambia el puerto:
server: {
  port: 5174,
  open: true,
}
```

### "EACCES: permission denied"
Ejecuta PowerShell como administrador

### Cambios no se reflejan
```powershell
# Detén el servidor (Ctrl+C)
# Limpia cache
rmdir /s .vite
# Reinicia
npm run dev
```

---

## ✅ Verificar que todo funcione

1. Abre http://localhost:5173
2. Debería cargarse la página de login
3. Usa las credenciales de prueba
4. Navega por los menús

¡Listo! El proyecto está funcionando.

---

## 📦 Estructura de carpetas creadas

```
react-project/
├── node_modules/          ← Librerías (NO modificar)
├── src/                   ← Código fuente
│   ├── components/
│   ├── pages/
│   ├── stores/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── dist/                  ← Build final (se crea con npm run build)
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🔗 Recursos útiles

- [Documentación React](https://react.dev)
- [Documentación Vite](https://vitejs.dev)
- [Documentación Tailwind](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Zustand](https://github.com/pmndrs/zustand)

---

## ❓ ¿Necesitas ayuda?

Si algo no funciona:
1. Revisa la consola del navegador (F12)
2. Revisa la terminal donde ejecutaste `npm run dev`
3. Intenta limpiar caché (`rmdir /s node_modules && npm install`)

**Desarrollado con ❤️ para la ULEAM**
