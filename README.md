# Dashboard de Datos con Fetch API

Práctica 2 — Presentación Asíncrona de Información  
Materia: Desarrollo Web  

## Descripción

Aplicación web que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com) para obtener y mostrar usuarios de forma dinámica. Implementa peticiones HTTP asíncronas con `fetch()` usando `async/await`, manejo de errores con `try/catch/finally`, estados visuales de carga y un filtro de búsqueda en tiempo real.

## Funcionalidades

- Carga de 10 usuarios desde una API REST externa
- Renderizado dinámico de tarjetas en el DOM
- Peticiones anidadas para obtener publicaciones por usuario
- Filtro de búsqueda en tiempo real por nombre o empresa
- Estados visuales: cargando, éxito y error
- Spinner de carga mientras se espera la respuesta
- Botón para limpiar el dashboard

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+) — Fetch API, async/await, Módulos ES6
- JSONPlaceholder API

## Estructura del proyecto

```
├── dashboard.html   # Estructura principal de la interfaz
├── dashboard.js     # Lógica principal, renderizado y eventos
├── api.js           # Módulo de servicios con las peticiones fetch
├── dashboard.css    # Estilos de la interfaz
└── README.md        # Este archivo
```

## Instrucciones de ejecución

> ⚠️ Este proyecto usa módulos ES6 (`type="module"`), por lo que **no puede abrirse directamente** con doble clic en el archivo HTML. Requiere un servidor local.

### Opción 1 — Live Server (VS Code)

1. Instala la extensión **Live Server** de Ritwick Dey en VS Code
2. Abre la carpeta del proyecto en VS Code
3. Clic derecho sobre `dashboard.html` → **Open with Live Server**

### Opción 2 — npx serve

1. Tener Node.js instalado
2. Abrir una terminal en la carpeta del proyecto
3. Ejecutar:

```bash
npx serve .
```

4. Abrir en el navegador:

```
http://localhost:3000/dashboard.html
```

## API utilizada

**JSONPlaceholder** — `https://jsonplaceholder.typicode.com`

| Endpoint | Descripción |
|----------|-------------|
| `GET /users` | Lista de 10 usuarios ficticios |
| `GET /posts?userId={id}` | Publicaciones de un usuario específico |

## Autor

Manuel — Práctica 2 Desarrollo Web
