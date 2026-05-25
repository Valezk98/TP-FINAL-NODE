# Countries DB — Proyecto final Node.js

Aplicación web para gestionar una base de datos de países. Permite sincronizar datos desde una API externa, mostrarlos en una tabla, y realizar operaciones CRUD (crear, editar y eliminar).

## Tecnologías utilizadas

### Backend

| Tecnología | Uso en el proyecto |
|------------|-------------------|
| **Node.js** | Entorno de ejecución del servidor |
| **Express 5** | Framework web, rutas y middleware |
| **ES Modules** (`.mjs`) | Módulos con `import` / `export` |
| **dotenv** | Variables de entorno (`PORT`, `HOST`, `MONGODB_URI`) |

### Base de datos

| Tecnología | Uso en el proyecto |
|------------|-------------------|
| **MongoDB** | Almacenamiento de países |
| **Mongoose** | Modelos, esquemas y conexión a la base de datos |

### Frontend (vistas del servidor)

| Tecnología | Uso en el proyecto |
|------------|-------------------|
| **EJS** | Plantillas HTML dinámicas |
| **express-ejs-layouts** | Layout compartido entre vistas |
| **HTML / CSS** | Archivos estáticos en `public/` |

### Integraciones y utilidades

| Tecnología | Uso en el proyecto |
|------------|-------------------|
| **Axios** | Consumo de [REST Countries API](https://restcountries.com) para sincronizar países |
| **express-validator** | Validación y sanitización de formularios |
| **Morgan** | Logging HTTP (dependencia instalada) |

## Arquitectura del proyecto

El código sigue una estructura por capas:

- **Routes** — Definición de endpoints
- **Controller** — Lógica de las peticiones HTTP
- **Service** — Reglas de negocio
- **Repository** — Acceso a datos
- **Model** — Esquema de Mongoose
- **Validations** — Reglas de validación de entrada

## Requisitos previos

- [Node.js](https://nodejs.org/) (v18 o superior recomendado)
- [MongoDB](https://www.mongodb.com/) (local o Atlas)

## Instalación y ejecución

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd final

# Instalar dependencias
npm install

# Configurar variables de entorno (crear .env en la raíz)
# PORT=4000
# HOST=localhost
# MONGODB_URI=mongodb://localhost:27017/tu_base

# Iniciar en modo desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:4000` (o el puerto definido en `.env`).

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor con recarga automática (`node --watch`) |

## Proyecto académico

Desarrollado como proyecto final de la **Diplomatura de Desarrollo Web FullStack con JavaScript** — NODO TECNOLÓGICO.
