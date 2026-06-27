// ============================================================
// App: Configuración principal de Express
// Arquitectura en capas: Routes → Controllers → Services → Repositories
// ============================================================
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swagger');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// ── Middlewares globales ──
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Documentación Swagger ──
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'TaskFlow API - Documentación',
  customCss: '.swagger-ui .topbar { display: none }',
}));

// ── Ruta raíz ──
app.get('/', (req, res) => {
  res.json({
    application: 'TaskFlow Solutions API',
    version: '1.0.0',
    description: 'API RESTful para gestión de tareas colaborativas',
    author: 'Diego Solano Castro',
    endpoints: {
      documentation: '/api-docs',
      tasks: '/api/tareas',
    },
  });
});

// ── Rutas de la API ──
app.use('/api/tareas', taskRoutes);

// ── Ruta no encontrada ──
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Ruta ${req.method} ${req.originalUrl} no encontrada`,
  });
});

// ── Middleware de errores ──
app.use(errorHandler);

module.exports = app;
