# Frontend Catálogo de Productos

Frontend para el catálogo de productos retail desarrollado con Next.js 16, React 19 y Tailwind CSS 4.

## Requisitos

- Node.js 18+
- npm 9+
- Backend del catálogo corriendo en `http://localhost:8080`

## Instalación

1. Clonar el repositorio

2. Instalar dependencias:

```bash
npm install
```

3. (Opcional) Configurar la URL del backend creando un archivo `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## Ejecución

### Desarrollo

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:3000`

### Producción

```bash
npm run build
npm start
```

## Estructura del Proyecto

```
app/
├── components/          # Componentes reutilizables
│   ├── Header.tsx       # Barra de navegación con búsqueda
│   ├── Sidebar.tsx      # Panel de filtros
│   ├── ProductCard.tsx  # Tarjeta de producto
│   └── ProductGrid.tsx  # Grilla de productos con paginación
├── services/            # Servicios para comunicación con API
│   ├── apiRequest.ts    # Cliente HTTP centralizado (Axios)
│   └── productService.ts # Servicios de productos
├── types/               # Tipos TypeScript
│   └── product.ts       # Interfaces de producto y filtros
├── product/
│   └── [id]/
│       └── page.tsx     # Página de detalle de producto
├── layout.tsx           # Layout principal
├── page.tsx             # Página principal del catálogo
└── globals.css          # Estilos globales
```
