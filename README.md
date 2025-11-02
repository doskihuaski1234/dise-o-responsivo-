
# React + TypeScript + Tailwind — Diseño Responsivo

Proyecto base que **cumple la tarea de Diseño Responsivo**: encabezado con logotipo y navegación (con **menú hamburguesa** en móvil), sección con **tres tarjetas**, y **footer** con redes sociales. Todo implementado con **React + TypeScript + Vite + Tailwind**.

> Framework de estilos elegido: **Tailwind CSS**.  
> Demostración de responsividad con utilidades: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, `hidden md:flex`, `text-xl md:text-2xl lg:text-3xl`, etc.

---

## 🚀 Scripts

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Producción
npm run build
npm run preview
```

---

## 🧩 Estructura

```
src/
  components/
    Header.tsx
    Card.tsx
    Footer.tsx
  styles/
    index.css   # Tailwind y documentación de media queries
  App.tsx
  main.tsx
index.html
tailwind.config.ts
postcss.config.cjs
vite.config.ts
```

---

## 📱 Diseño Responsivo (Resumen)

- **Móvil (≤600px)**: menú hamburguesa visible (`md:hidden`), tarjetas en **1 columna** (`grid-cols-1`), tipografía y márgenes cómodos.
- **Tableta (601–1024px)**: menú horizontal visible (`md:flex`), tarjetas en **2 columnas** (`sm:grid-cols-2`).
- **Escritorio (>1024px)**: tarjetas en **3 columnas** (`lg:grid-cols-3`) y layout más amplio.

La documentación adicional está comentada en `src/styles/index.css`.

---

## 🖼️ Capturas (añade tus imágenes)

Incluye en este README tres capturas dentro de `docs/`:

- `docs/mobile.png` — vista móvil
- `docs/tablet.png` — vista tablet
- `docs/desktop.png` — vista escritorio

Y referencia aquí:

```
![Móvil](docs/mobile.png)
![Tablet](docs/tablet.png)
![Escritorio](docs/desktop.png)
```

---

## 🌍 Despliegue (Vercel recomendado)

1. Sube este proyecto a un repositorio GitHub.
2. Entra a **Vercel** → `Add New...` → `Project` → importa tu repo.
3. Framework Preset: **Vite**. Build Command: `npm run build`. Output: `dist/`.
4. Deploy. Obtendrás una URL tipo: `https://tu-proyecto.vercel.app`.

> Alternativas: **Netlify** (drag & drop o repo), **GitHub Pages** (usar `vite` + acción de CI o `vercel` CLI).

### vercel.json (opcional)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

---

## 🔗 Entregables Requeridos

- Enlace al **repositorio GitHub**.
- Enlace al **sitio desplegado** (Vercel, Netlify o GitHub Pages).
- **README** con capturas y explicación del enfoque responsivo.

---

## 🧪 Pruebas

Usa las **Herramientas del Navegador (F12)** → `Toggle Device Toolbar` para simular móvil/tablet/escritorio y valida:
- El menú hamburguesa aparece en móvil y el menú horizontal en escritorio.
- Las tarjetas cambian de 1→2→3 columnas (móvil→tablet→escritorio).

---

## ✅ Cumplimiento de la Tarea

- Header con logotipo y menú ✔️
- Main con título y párrafo ✔️
- Section con 3 cards ✔️
- Footer con redes ✔️
- Menú hamburguesa en móvil ✔️
- Cards 1/2/3 columnas según breakpoints ✔️
- Documentación de responsividad ✔️

¡Éxitos! 💪
