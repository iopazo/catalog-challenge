# API Catálogo de Productos

API REST para gestión de catálogo de productos retail con búsqueda, filtrado y paginación.

## Requisitos

- Java 17+
- Maven 3.6+

## Instalación

1. Clonar el repositorio
2. Navegar al directorio del proyecto
3. Ejecutar:

```bash
./mvnw clean install
```

## Ejecución

```bash
./mvnw spring-boot:run
```

El servicio estará disponible en `http://localhost:8080`

## Documentación API

Swagger UI disponible en: `http://localhost:8080/swagger-ui.html`

## Endpoints Principales

- `GET /api/products` - Obtener productos con filtros y paginación
- `GET /api/products/search?q=texto` - Buscar productos
- `GET /api/products/{id}` - Detalle de producto
- `GET /api/products/categories` - Listar categorías
- `GET /api/products/brands` - Listar marcas

## Tests

Para ejecutar los tests:

```bash
./mvnw test
```

## Datos de Prueba

El proyecto carga automáticamente productos de ejemplo desde `catalog.json` al iniciar.

## Consideraciones de Escalabilidad

Para manejar mayor volumen de datos en producción se recomienda implementar base de datos persistente, sistema de caché para guardar categorías y configuraciones de filtrado. Agregar índices optimizados para búsqueda y considerar arquitectura de microservicios quizas con logica de outbox pensando que la data podria venir de una fuente de datos de un OMS.
