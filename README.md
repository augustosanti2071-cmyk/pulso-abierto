# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
# Pulso Abierto

Aplicación web desarrollada con React, TypeScript y Vite para consultar criptomonedas, gestionar favoritos con Zustand y navegar entre vistas con React Router.

## Enlaces del proyecto

- **Sitio en producción (Vercel):** https://pulso-abierto-henna.vercel.app/
- **Repositorio (GitHub):** https://github.com/augustosanti2071-cmyk/pulso-abierto

## Ejecución local

1. Instalar dependencias:
   ```bash
   npm install
   ## Verificación final

- **Pruebas ejecutadas:** pruebas automatizadas con Vitest (`npx vitest run`) y revisión funcional de vistas, favoritos y rutas.
- **Build generado correctamente:** compilación de producción verificada con Vite (`npm run build` generando `dist/` sin errores).
- **Preview comprobado:** aplicación verificada en vista previa/navegación de rutas y recarga sin errores.
- **Despliegue realizado:** publicado en Vercel en `https://pulso-abierto-henna.vercel.app/` desde el repositorio `https://github.com/augustosanti2071-cmyk/pulso-abierto`.
- **Fecha de verificación:** 13 de diciembre de 2026.