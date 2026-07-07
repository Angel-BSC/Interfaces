# ⚡ QUICK START - Sistema Becas en 5 minutos

## 🏃 Opción 1: Si tienes Node.js instalado

### Windows PowerShell
```powershell
# 1. Navega a la carpeta
cd "C:\Users\Administrator\Desktop\Interfaces\react-project"

# 2. Instala dependencias (primera vez)
npm install

# 3. Inicia el servidor
npm run dev

# 4. Tu navegador se abre automáticamente en http://localhost:5173
```

### Windows CMD
```cmd
cd C:\Users\Administrator\Desktop\Interfaces\react-project
npm install
npm run dev
```

---

## 🏃 Opción 2: Si NO tienes Node.js

### 1. Descargar Node.js
- Ve a https://nodejs.org/
- Descarga la versión **LTS** (Long Term Support)
- Ejecuta el instalador
- ✅ Marca "Add to PATH"
- Reinicia tu terminal

### 2. Verificar instalación
```powershell
node --version    # Debería mostrar v16 o superior
npm --version     # Debería mostrar 8 o superior
```

### 3. Seguir pasos de Opción 1

---

## 🔐 Credenciales para probar

### Como Estudiante
```
Usuario:     estudiante
Contraseña:  beca123
```

### Como Administrador
```
Usuario:     admin
Contraseña:  admin123
```

---

## 📱 ¿Qué pruebo primero?

### Como Estudiante
1. ✅ Ve al Dashboard (inicio)
2. ✅ Entra a "Solicitudes"
3. ✅ Crea una nueva solicitud
4. ✅ Ve tu perfil
5. ✅ Sube documentos
6. ✅ Revisa tus pagos

### Como Administrador
1. ✅ Ve al Dashboard
2. ✅ Entra a "Aprobaciones"
3. ✅ Aprueba/rechaza solicitudes
4. ✅ Crea convocatorias
5. ✅ Agrega requisitos
6. ✅ Revisa reportes

---

## ⌨️ Comandos útiles

```powershell
# Iniciar en desarrollo (lo que ya ejecutaste)
npm run dev

# Parar el servidor
# Ctrl + C en la terminal

# Compilar para producción
npm run build

# Ver el build en tu navegador
npm run preview

# Limpiar caché (si hay problemas)
rmdir /s node_modules
npm install
npm run dev
```

---

## 🐛 Troubleshooting rápido

| Problema | Solución |
|----------|----------|
| "npm: comando no encontrado" | Reinstala Node.js y reinicia terminal |
| Puerto 5173 en uso | Cambia en vite.config.js: `port: 5174` |
| Cambios no se ven | Recarga F5 en navegador, limpia cache |
| node_modules corrupto | `rmdir /s node_modules && npm install` |
| Error al instalar | `npm cache clean --force && npm install` |

---

## 📁 Estructura vista rápida

```
react-project/
├── src/              ← Tu código aquí
├── dist/             ← Build para producción
├── node_modules/     ← Dependencias (NO tocar)
├── package.json      ← Definición del proyecto
└── README.md         ← Documentación completa
```

---

## 🎯 Páginas disponibles

**Estudiante:**
- Dashboard (inicio)
- Mis solicitudes
- Mi perfil
- Mis documentos
- Mis pagos

**Administrador:**
- Dashboard (inicio)
- Aprobación de solicitudes
- Crear convocatorias
- Gestionar requisitos
- Reportes y estadísticas

---

## 💾 Los datos se guardan en...

Tu navegador guarda todo automáticamente en **localStorage**.

Si limpias el historial del navegador (Ctrl+Shift+Supr), pierdes los datos.

Para persistencia real, necesitas un backend.

---

## 📖 Documentación completa

Si necesitas más detalles:
- `README.md` - Overview general
- `INSTALACION.md` - Guía detallada
- `COMPONENTES.md` - Referencia de componentes
- `MEJORAS_FUTURAS.md` - Ideas para escalar

---

## ✅ Verificación final

Cuando ejecutes `npm run dev`, verás algo como esto:

```
  VITE v4.4.5  ready in 100 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

✅ Si lo ves = **¡Proyecto funcionando!**

---

## 🎉 ¡Listo!

Tu proyecto React está corriendo. Abre http://localhost:5173 en tu navegador.

### Las primeras 3 cosas que verás:
1. Página de login
2. 2 botones de demo para probar rápido
3. 2 interfaces completas (estudiante y admin)

---

## 🆘 Ayuda rápida

Si algo no funciona:

1. **Revisa la consola:** Presiona F12 en el navegador
2. **Mira los errores:** En la terminal donde ejecutaste `npm run dev`
3. **Limpia caché:** Ctrl+Shift+Supr (navegador) + Ctrl+C (servidor) + `npm install`
4. **Consulta README.md:** Tiene más detalles

---

## 📞 Contacto

Cualquier duda:
- Lee los archivos `.md` incluidos
- Revisa la consola (F12) para errores
- Reinstala `npm install` si nada funciona

---

**¡Disfruta tu aplicación Sistema Becas! 🚀**

Última actualización: Julio 4, 2026
