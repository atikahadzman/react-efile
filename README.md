# system structure

<img width="873" height="751" alt="react-efile" src="https://github.com/user-attachments/assets/39eeb397-6158-414e-a43e-1f7174b8a756" />

react-efile/
├── node_modules/
├── public/
├── src/
│   ├── api/						# sets up the HTTP client once
|   |   └── axios.ts
│   ├── assets/
|   |   └── some images          
│   ├── component/
|   |   ├── alert/
|   |   ├── forms/
|   |   ├── table/
|   |   ├── pagination.tsx
|   |   └── protectedRoute.tsx
│   ├── hooks/       				# manages data for components     
│   │   ├── useAuth.ts
│   │   ├── useCategory.ts
│   │   ├── useFiles.ts
│   │   └── useTokenExpiry.ts
│   ├── layout               
│   │   ├── footer.tsx
│   │   ├── layout.tsx
│   │   ├── navbar.tsx
│   │   └── sidebar.tsx
│   ├── pages/                      # displays data and handles clicks
│   │   ├── categories/
│   │   |     ├── index.tsx
│   │   |     └── table.tsx
│   │   ├── dashboard/
│   │   |     ├── index.tsx
│   │   |     └── table.tsx
│   │   ├── error/
│   │   |     └── notfound.tsx
│   │   ├── files/
│   │   |     ├── index.tsx
│   │   |     └── table.tsx
│   │   ├── login/
│   │   |     ├── index.tsx
│   │   |     └── Login.css
│   ├── services/   				# one function per backend endpoint         
│   │   ├── auth.ts
│   │   ├── category.tsx
│   │   ├── files.ts
│   │   └── transaction.tsx
│   ├── types/         
│   │   ├── auth.ts
│   │   ├── category.ts
│   │   ├── files.ts
│   │   └── transaction.ts
│   └── utils/                 
│       ├── auth.ts
│       └── handleDelete.ts
├── App.css
├── App.tsx
├── index.css  
└── main.tsx


# react-router-dom library

A library used navigation between pages in a React application without reloading the entire website.

```
npm install react-router-dom
```

# axios library

A library to send HTTP requests from your React application to a server or API

```
npm install axios
```

# axios library

A library for icons

```
pnpm add react-icons
```
```
npm install lucide-react
```

## date picker library
```
npm install flatpickr
```

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
