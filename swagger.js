// ============================================================
// Configuración de Swagger / OpenAPI 3.0
// Genera documentación interactiva de la API
// ============================================================
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'TaskFlow Solutions API',
      version: '1.0.0',
      description:
        'API RESTful para la gestión de tareas colaborativas dentro de un equipo de trabajo. ' +
        'Permite registrar, asignar, actualizar y eliminar tareas, así como consultar su estado en tiempo real.',
      contact: {
        name: 'Diego Solano Castro',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo',
      },
    ],
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
