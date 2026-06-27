# TaskFlow Solutions API

API RESTful para la gestión de tareas colaborativas dentro de un equipo de trabajo.  
Permite registrar, asignar, actualizar y eliminar tareas, así como consultar su estado en tiempo real.

**Producto Académico N°3** — Desarrollo de Aplicaciones Web (24UC00317)  
**Estudiante:** Diego Solano Castro  
**Docente:** Ing. Christian Vega Cervantes

---

## 1. Diseño de la Arquitectura

El proyecto implementa una **arquitectura en capas** (Layered Architecture), un patrón de diseño escalable que separa responsabilidades y facilita el mantenimiento:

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
│   │   └── taskService.js       # Lógica de negocio y validaciones
│   ├── controllers/
│   │   └── taskController.js    # Manejo de solicitudes HTTP
│   ├── routes/
│   │   └── taskRoutes.js        # Definición de rutas RESTful
│   ├── middlewares/
│   │   └── errorHandler.js      # Manejo centralizado de errores
│   └── app.js                   # Configuración de Express
├── tests/
│   ├── unit/
│   │   └── taskService.test.js  # Pruebas unitarias del servicio
│   └── integration/
│       └── taskRoutes.test.js   # Pruebas de integración de endpoints
├── docs/
│   └── TaskFlow_Postman_Collection.json  # Colección para Postman
├── .env.example                 # Variables de entorno de ejemplo
├── .gitignore
├── package.json
├── server.js                    # Punto de entrada del servidor
├── swagger.js                   # Configuración de OpenAPI/Swagger
└── README.md
```

### Flujo de la arquitectura

```
Cliente HTTP  →  Routes  →  Controllers  →  Services  →  Repositories  →  Base de Datos
                 (rutas)    (HTTP req/res)   (lógica)    (acceso a datos)     (SQLite)
```

Cada capa tiene una responsabilidad única:
- **Routes:** Define los endpoints y los métodos HTTP permitidos.
- **Controllers:** Recibe las solicitudes HTTP, extrae los datos y delega al servicio.
- **Services:** Contiene la lógica de negocio y las validaciones de dominio.
- **Repositories:** Abstrae el acceso a la base de datos mediante el patrón Repository.
- **Models:** Define la estructura de los datos con el ORM Sequelize.

---

## 2. Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|---|---|---|
| **Node.js** | v18+ | Entorno de ejecución del servidor |
| **Express.js** | 4.21 | Framework web para la API REST |
| **Sequelize** | 6.37 | ORM para manejo de base de datos relacional |
| **SQLite** | 5.1 | Base de datos relacional ligera |
| **Swagger/OpenAPI** | 3.0 | Documentación interactiva de la API |
| **Jest** | 29.7 | Framework de pruebas unitarias |
| **Supertest** | 7.0 | Pruebas de integración HTTP |
| **Git/GitHub** | — | Control de versiones |

### Justificación de la elección tecnológica

- **Node.js + Express:** Permiten desarrollar APIs REST de forma rápida y eficiente. Express es el framework más utilizado del ecosistema Node.js y ofrece un sistema de middlewares flexible.
- **Sequelize + SQLite:** Sequelize es un ORM maduro que abstrae las consultas SQL y soporta múltiples dialectos (MySQL, PostgreSQL, SQLite). Se eligió SQLite como base de datos relacional por su simplicidad de configuración (no requiere un servidor externo), lo que facilita la portabilidad del proyecto.
- **Jest + Supertest:** Jest es el framework de testing estándar del ecosistema JavaScript. Supertest permite realizar pruebas de integración directamente sobre los endpoints HTTP sin necesidad de levantar el servidor.

---

## 3. Modelo de Datos

### Tabla: `tareas`

| Campo | Tipo | Restricciones |
|---|---|---|
| `id` | INTEGER | PK, Auto-increment |
| `titulo` | VARCHAR(150) | NOT NULL, mínimo 3 caracteres |
| `descripcion` | TEXT | Opcional |
| `prioridad` | ENUM | `'alta'`, `'media'`, `'baja'` — default: `'media'` |
| `estado` | ENUM | `'pendiente'`, `'en_progreso'`, `'completada'`, `'cancelada'` — default: `'pendiente'` |
| `usuario_asignado` | VARCHAR(100) | NOT NULL |
| `created_at` | DATETIME | Generado automáticamente |
| `updated_at` | DATETIME | Generado automáticamente |

---

## 4. Endpoints de la API

### Rutas disponibles

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/` | Información general de la API |
| `GET` | `/api-docs` | Documentación interactiva Swagger |
| `POST` | `/api/tareas` | Registrar una nueva tarea |
| `GET` | `/api/tareas` | Consultar todas las tareas (con filtros) |
| `GET` | `/api/tareas/:id` | Consultar tarea por ID |
| `PUT` | `/api/tareas/:id` | Actualizar una tarea existente |
| `DELETE` | `/api/tareas/:id` | Eliminar una tarea |

### Filtros de consulta (query params)

La API permite filtrar tareas por usuario asignado, estado y/o prioridad:

```
GET /api/tareas?estado=pendiente
GET /api/tareas?prioridad=alta
GET /api/tareas?usuario_asignado=Diego
GET /api/tareas?estado=en_progreso&prioridad=media
```

### Ejemplos de uso

**Crear una tarea:**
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

**Respuesta exitosa (201):**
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

**Respuesta de error (400):**
```json
{
  "success": false,
  "message": "El título es obligatorio y debe tener al menos 3 caracteres"
}
```

---

## 5. Documentación Swagger

La API cuenta con documentación interactiva generada con **Swagger UI** bajo el estándar **OpenAPI 3.0**. Con el servidor en ejecución, se puede acceder desde:

```
http://localhost:3000/api-docs
```

Desde la interfaz de Swagger se pueden probar todos los endpoints directamente en el navegador.

---

## 6. Pruebas

El proyecto cuenta con **29 pruebas automatizadas** distribuidas en dos niveles:

### Pruebas unitarias (12 tests)

Validan la lógica de negocio del servicio de forma aislada, utilizando mocks del repositorio:

- Creación de tareas con datos válidos e inválidos
- Validación de campos obligatorios (título, usuario asignado)
- Asignación de valores por defecto (prioridad, estado)
- Consulta de tareas existentes y no existentes
- Actualización y eliminación con manejo de errores 404

### Pruebas de integración (17 tests)

Validan el flujo completo HTTP → Controller → Service → Base de datos, utilizando una base de datos SQLite en memoria:

- CRUD completo (POST, GET, PUT, DELETE)
- Filtrado por estado, prioridad y usuario asignado
- Respuestas de error para datos inválidos y recursos no encontrados
- Ruta raíz y manejo de rutas inexistentes

### Ejecución de pruebas

```bash
# Todas las pruebas
npm test

# Solo unitarias
npm run test:unit

# Solo integración
npm run test:integration
```

---

## 7. Instalación y Ejecución

### Requisitos previos
- Node.js v18 o superior
- npm (incluido con Node.js)

### Pasos

```bash
# Clonar el repositorio
git clone https://github.com/DSolanoCastro/PA03.git
cd PA03

# Instalar dependencias
npm install

# Iniciar el servidor
npm start
```

El servidor se levanta en `http://localhost:3000` y la documentación Swagger estará disponible en `http://localhost:3000/api-docs`.

---

## 8. Colección de Postman

Se incluye una colección de Postman en `docs/TaskFlow_Postman_Collection.json` con todos los endpoints preconfigurados y datos de ejemplo. Para utilizarla:

1. Abrir Postman
2. Importar → Seleccionar archivo → `docs/TaskFlow_Postman_Collection.json`
3. Los endpoints estarán listos para ejecutar contra `http://localhost:3000`
