# 🚀 Guía paso a paso: Publicar en Netlify

## Opción A: Deploy Manual (Rápido - 2 minutos)

1. Ve a https://app.netlify.com
2. Haz clic en "Add new site" > "Deploy manually"
3. Arrastra la carpeta `kanban-dashboard` completa
4. ¡Listo! Tu URL será algo como: `https://kanban-dashboard-123.netlify.app`

**Ventaja:** Funciona inmediatamente, sin configuración

**Desventaja:** Si haces cambios, debes volver a arrastrar la carpeta

---

## Opción B: Conectar GitHub + Netlify (Recomendado - 5 minutos)

### Paso 1: Crear repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `kanban-dashboard` (o el que prefieras)
3. Marca como **Público** (o privado, ambos funcionan)
4. **NO** marques "Add README" (ya tenemos uno)
5. Haz clic en "Create repository"

### Paso 2: Subir código a GitHub

Abre PowerShell o Terminal en la carpeta del proyecto y ejecuta:

```bash
# Navegar a la carpeta del proyecto
cd kanban-dashboard

# Inicializar Git (si no está inicializado)
git init

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "Initial commit: Kanban Dashboard"

# Conectar con GitHub (reemplaza TU-USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU-USUARIO/kanban-dashboard.git

# Cambiar a rama main
git branch -M main

# Subir a GitHub
git push -u origin main
```

**Nota:** Si es la primera vez, GitHub te pedirá autenticarte.

### Paso 3: Conectar GitHub con Netlify

1. Ve a https://app.netlify.com
2. Haz clic en "Add new site" > "Import an existing project"
3. Selecciona "GitHub"
4. Autoriza Netlify (si es necesario)
5. Busca tu repositorio `kanban-dashboard`
6. Configuración:
   - **Build command:** (déjalo vacío)
   - **Publish directory:** `kanban-dashboard` (o `.` si subiste solo los archivos)
7. Haz clic en "Deploy site"

### Paso 4: Configurar el directorio correcto

Si Netlify no encuentra `index.html`:

1. Ve a Site settings > Build & deploy
2. En "Build settings", edita:
   - **Base directory:** `kanban-dashboard` (o `.`)
   - **Publish directory:** `kanban-dashboard` (o `.`)
3. Guarda y vuelve a hacer deploy

---

## ✅ Verificar que funciona

1. Netlify te dará una URL como: `https://kanban-dashboard-123.netlify.app`
2. Abre esa URL en tu navegador
3. Deberías ver tu tablero Kanban funcionando

---

## 🔄 Actualizar el sitio (solo si usaste GitHub)

Cada vez que hagas cambios:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

Netlify detectará los cambios automáticamente y hará un nuevo deploy en ~30 segundos.

---

## 🎯 ¿Cuál elegir?

- **Deploy Manual:** Si solo quieres publicarlo rápido y no planeas hacer muchos cambios
- **GitHub + Netlify:** Si quieres actualizaciones automáticas y control de versiones

**Recomendación:** Usa GitHub + Netlify. Una vez configurado, es más fácil mantenerlo actualizado.
