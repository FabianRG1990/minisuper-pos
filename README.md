# MiniSuper-POS

Punto de venta (POS) para minisúper, construido como monorepo **Nx** con **Angular**.

Stack: Nx 22.7.0 · Angular 21.2 · TypeScript 5.9 · Vitest · Playwright · ESLint · Prettier · Yarn 4 (berry).

## Requisitos

- Node.js 20+
- Yarn 4 (viene fijado vía `packageManager` en `package.json`; usa `corepack enable`)

## Comandos

```bash
yarn install            # instalar dependencias
yarn nx serve pos       # levantar la app en desarrollo
yarn nx build pos       # build de producción
yarn nx lint pos        # lint
yarn nx test pos        # unit tests (Vitest)
yarn nx e2e pos-e2e     # e2e (Playwright)
yarn nx graph           # ver el grafo de proyectos
```

## Estructura

```
apps/          # aplicaciones (pos)
libs/          # librerías compartidas por dominio
```
