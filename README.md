# React + TypeScript + Vite + React Compiler + Tailwind CSS Micro-frontend MCVE

This repository exhibits the barebone structure for a micro-frontend setup, where both the host app and remote app use [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/), [React Compiler](https://react.dev/learn/react-compiler), and [Tailwind CSS](https://tailwindcss.com/).

The remote app exposes two components, `Div` and `Button`, which the host app loads lazily. The `Button` component accepts props from the host app, and also maintains its own state.

To get started, use `npm run dev` for each project.

## Caveats
#### Up-to-dateness
Active development is still taking place within the federation plugin (June 2026). It is not impossible that this demo lags behind best practices as the upstream packages evolve and improve.

#### Tailwind CSS in Remote App
At least one of the remote components the host app imports must include the remote `index.css` for Tailwind CSS to kick into action.

As such, the two demo components have the following import:
```ts
import "../index.css"; // to load tailwind
```