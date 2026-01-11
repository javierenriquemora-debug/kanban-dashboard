# 📤 Cómo subir el tablero a GitHub

## Opción 1: Subir desde la web (MÁS FÁCIL - Sin instalar nada)

### Paso 1: Crear el repositorio en GitHub

1. Ve a https://github.com/new
2. **Repository name:** `kanban-dashboard` (o el nombre que prefieras)
3. Marca como **Público** o **Privado** (ambos funcionan)
4. **NO marques** "Add a README file" (ya tenemos archivos)
5. Haz clic en **"Create repository"**

### Paso 2: Subir archivos desde la web

1. GitHub te mostrará una página con opciones
2. Busca la sección **"uploading an existing file"**
3. Haz clic en **"uploading an existing file"** o arrastra los archivos directamente
4. Arrastra TODOS los archivos de la carpeta `kanban-dashboard`:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
   - `GUIA_DEPLOY.md`
   - `netlify.toml`
   - `_redirects`
5. En la parte inferior, escribe un mensaje: `Initial commit: Kanban Dashboard`
6. Haz clic en **"Commit changes"**

### Paso 3: Conectar con Netlify

1. Ve a https://app.netlify.com
2. Si ya conectaste GitHub, ve a **"Add new site"** > **"Import an existing project"**
3. Selecciona **GitHub**
4. Busca tu repositorio `kanban-dashboard`
5. Configuración:
   - **Build command:** (déjalo vacío)
   - **Publish directory:** `.` (un punto)
6. Haz clic en **"Deploy site"**

¡Listo! Tu tablero estará en internet en ~30 segundos.

---

## Opción 2: Usar Git desde terminal (Si tienes Git instalado)

### Paso 1: Instalar Git (si no lo tienes)

1. Descarga Git desde: https://git-scm.com/download/win
2. Instala con las opciones por defecto
3. Reinicia PowerShell/Terminal

### Paso 2: Crear repositorio en GitHub

1. Ve a https://github.com/new
2. Crea el repositorio (igual que en Opción 1)
3. **NO** marques "Add README"

### Paso 3: Subir código desde terminal

Abre PowerShell en la carpeta del proyecto y ejecuta:

```powershell
# Navegar a la carpeta
cd C:\Users\javier.mora\.cursor\kanban-dashboard

# Inicializar Git
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: Kanban Dashboard"

# Conectar con GitHub (reemplaza TU-USUARIO con tu usuario)
git remote add origin https://github.com/TU-USUARIO/kanban-dashboard.git

# Cambiar a rama main
git branch -M main

# Subir a GitHub
git push -u origin main
```

**Nota:** La primera vez te pedirá autenticarte con GitHub.

---

## ✅ Verificar que funcionó

1. Ve a tu repositorio en GitHub: `https://github.com/TU-USUARIO/kanban-dashboard`
2. Deberías ver todos los archivos
3. Ve a Netlify y verifica que el deploy se completó
4. Abre la URL que te dio Netlify

---

## 🔄 Actualizar el sitio después

Cada vez que hagas cambios:

**Si usaste la Opción 1 (web):**
- Edita los archivos en GitHub directamente, o
- Sube los archivos nuevos desde la web

**Si usaste la Opción 2 (terminal):**
```powershell
git add .
git commit -m "Descripción de los cambios"
git push
```

Netlify detectará los cambios automáticamente.
