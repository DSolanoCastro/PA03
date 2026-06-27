# TaskFlow Solutions API

API RESTful para la gestión de tareas colaborativas dentro de un equipo de trabajo.  
**Producto Académico N°3** — Desarrollo de Aplicaciones Web  
**Autor:** Diego Solano Castro

---

## Arquitectura del Proyecto

El proyecto implementa una **arquitectura en capas** (Layered Architecture) que separa responsabilidades y facilita el mantenimiento y la escalabilidad:

```
PA03/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de Sequelize + SQLite
│   ├── models/
│   │   └── Task.js              # Modelo de datos (ORM)
│   ├── repositories/
│   │   └── taskRepository.js    # Capa de acceso a datos
│   ├── services/
│   │   └── taskService.js       # Lógica de negocio
│   ├── controllers/
│   │   └── taskController.js    # Manejo de solicitudes HTTP
│   ├── routes/
│   │   └── taskRoutes.js        # Definición de rutas REST
│   ├── middlewares/
│   │   └── errorHandler.js      # Manejo centralizado de errores
│   └── app.js                   # Configuración de Express
├── tests/
│   ├── unit/
│   │   └── taskService.test.js  # Pruebas unitarias
│   └── integration/
│       └── taskRoutes.test.js   # Pruebas de integración
├── docs/
│   └── TaskFlow_Postman_Collection.json
├── .env                         # Variables de entorno
├── .gitignore
├── package.json
├── server.js                    # Punto de entrada
├── swagger.js                   # Configuración OpenAPI/Swagger
└── README.md
```

### Patrón de diseño

```
Cliente HTTP  →  Routes  →  Controllers  →  Services  →  Repositories  →  Base de Datos
                  (rutas)    (HTTP req/res)   (lógica)     (acceso a datos)    (SQLite)
```

---

## Tecnologías Utilizadas

| Tecnología | Propósito |
|---|---|
| **Node.js** | Entorno de ejecución del servidor |
| **Express.js** | Framework web para la API REST |
| **Sequelize** | ORM para manejo de base de datos |
| **SQLite** | Base de datos relacional (ligera, sin servidor) |
| **Swagger/OpenAPI** | Documentación interactiva de la API |
| **Jest** | Framework de pruebas unitarias |
| **Supertest** | Pruebas de integración HTTP |
| **Git/GitHub** | Control de versiones |

---

## Instalación y Ejecución

### Requisitos previos
- Node.js (v18 o superior)
- npm (incluido con Node.js)
- Git

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/DSolanoCastro/PA03.git
cd PA03

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor
npm start
```

El servidor se levanta en `http://localhost:3000`

---

## Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/` | Información general de la API |
| `GET` | `/api-docs` | Documentación Swagger interactiva |
| `POST` | `/api/tareas` | Crear una nueva tarea |
| `GET` | `/api/tareas` | Listar todas las tareas |
| `GET` | `/api/tareas/:id` | Obtener tarea por ID |
| `PUT` | `/api/tareas/:id` | Actualizar una tarea |
| `DELETE` | `/api/tareas/:id` | Eliminar una tarea |

### Filtros disponibles (query params)

```
GET /api/tareas?estado=pendiente
GET /api/tareas?prioridad=alta
GET /api/tareas?usuario_asignado=Diego
GET /api/tareas?estado=en_progreso&prioridad=media
```

### Ejemplo de uso

**Crear tarea:**
```bash
curl -X POST http://localhost:3000/api/tareas \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Diseñar interfaz de login",
    "descripcion": "Crear mockups del módulo de autenticación",
    "prioridad": "alta",
    "estado": "pendiente",
    "usuario_asignado": "Diego Solano"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Tarea creada exitosamente",
  "data": {
    "id": 1,
    "titulo": "Diseñar interfaz de login",
    "descripcion": "Crear mockups del módulo de autenticación",
    "prioridad": "alta",
    "estado": "pendiente",
    "usuario_asignado": "Diego Solano",
    "created_at": "2026-06-27T23:00:00.000Z",
    "updated_at": "2026-06-27T23:00:00.000Z"
  }
}
```

---

## Documentación Swagger

Con el servidor corriendo, abre en tu navegador:

```
http://localhost:3000/api-docs
```

Podrás probar todos los endpoints directamente desde la interfaz visual de Swagger.

---

## Pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Solo pruebas unitarias
npm run test:unit

# Solo pruebas de integración
npm run test:integration
```

### Cobertura de pruebas

**Pruebas unitarias** (taskService):
- Crear tarea con datos válidos
- Validación de título obligatorio y longitud mínima
- Validación de usuario asignado obligatorio
- Valores por defecto de prioridad y estado
- Obtener tarea existente y no existente
- Actualizar tarea existente y no existente
- Eliminar tarea existente y no existente

**Pruebas de integración** (endpoints HTTP):
- POST — crear tarea, validación de campos requeridos
- GET — listar tareas, filtros por estado/prioridad/usuario
- GET /:id — obtener por ID, error 404
- PUT — actualizar tarea, error 404
- DELETE — eliminar tarea, error 404
- Ruta raíz y rutas no encontradas

---

## Colección de Postman

Importa el archivo `docs/TaskFlow_Postman_Collection.json` en Postman para probar todos los endpoints con datos de ejemplo precargados.

---

## Modelo de Datos

### Tabla: `tareas`

| Campo | Tipo | Restricciones |
|---|---|---|
| `id` | INTEGER | PK, Auto-increment |
| `titulo` | VARCHAR(150) | NOT NULL, min 3 caracteres |
| `descripcion` | TEXT | Opcional |
| `prioridad` | ENUM | 'alta', 'media', 'baja' (default: 'media') |
| `estado` | ENUM | 'pendiente', 'en_progreso', 'completada', 'cancelada' (default: 'pendiente') |
| `usuario_asignado` | VARCHAR(100) | NOT NULL |
| `created_at` | DATETIME | Auto-generado |
| `updated_at` | DATETIME | Auto-generado |
