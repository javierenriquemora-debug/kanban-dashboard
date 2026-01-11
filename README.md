# 📋 Dashboard Kanban

Un tablero Kanban interactivo para gestionar tareas con prioridades, fechas límite y filtros.

## 🚀 Cómo publicar en internet

### Opción 1: Netlify (Más fácil - Recomendado)

1. **Crear cuenta en Netlify:**
   - Ve a [netlify.com](https://www.netlify.com)
   - Crea una cuenta gratuita (puedes usar GitHub, Google, o email)

2. **Publicar el proyecto:**
   - Arrastra y suelta la carpeta `kanban-dashboard` en la página de Netlify
   - O haz clic en "Add new site" > "Deploy manually"
   - Netlify te dará una URL como: `https://tu-proyecto.netlify.app`

3. **¡Listo!** Tu tablero estará disponible en internet

### Opción 2: Vercel

1. **Crear cuenta en Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Crea una cuenta gratuita

2. **Publicar:**
   - Instala Vercel CLI: `npm i -g vercel`
   - En la carpeta del proyecto, ejecuta: `vercel`
   - Sigue las instrucciones

### Opción 3: GitHub Pages

1. **Crear repositorio en GitHub:**
   - Crea una cuenta en [github.com](https://github.com)
   - Crea un nuevo repositorio (público)

2. **Subir el código:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/tu-repositorio.git
   git push -u origin main
   ```

3. **Activar GitHub Pages:**
   - Ve a Settings > Pages
   - Source: Deploy from a branch
   - Branch: main, folder: / (root)
   - Tu sitio estará en: `https://tu-usuario.github.io/tu-repositorio`

### Opción 4: Surge.sh (Muy simple)

1. **Instalar Surge:**
   ```bash
   npm install -g surge
   ```

2. **Publicar:**
   ```bash
   cd kanban-dashboard
   surge
   ```
   - Sigue las instrucciones
   - Tu sitio estará en: `https://tu-proyecto.surge.sh`

## 📝 Notas importantes

- **localStorage:** Los datos se guardan en el navegador del usuario, no en un servidor
- **HTTPS:** Todos estos servicios ofrecen HTTPS automáticamente
- **Gratis:** Todas estas opciones tienen planes gratuitos

## 🎯 Recomendación

**Netlify** es la opción más fácil si no quieres usar Git. Solo arrastra y suelta la carpeta.
