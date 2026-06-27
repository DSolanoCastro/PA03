// ============================================================
// Routes: /api/tareas
// Definición de rutas RESTful para el recurso "tareas"
// Incluye documentación Swagger/OpenAPI en cada endpoint
// ============================================================
const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       required:
 *         - titulo
 *         - usuario_asignado
 *       properties:
 *         id:
 *           type: integer
 *           description: ID auto-generado de la tarea
 *         titulo:
 *           type: string
 *           minLength: 3
 *           maxLength: 150
 *           description: Título de la tarea
 *         descripcion:
 *           type: string
 *           description: Descripción detallada de la tarea
 *         prioridad:
 *           type: string
 *           enum: [alta, media, baja]
 *           description: Nivel de prioridad
 *         estado:
 *           type: string
 *           enum: [pendiente, en_progreso, completada, cancelada]
 *           description: Estado actual de la tarea
 *         usuario_asignado:
 *           type: string
 *           description: Nombre del usuario responsable
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *       example:
 *         titulo: "Diseñar interfaz de usuario"
 *         descripcion: "Crear los mockups del módulo de reportes"
 *         prioridad: "alta"
 *         estado: "pendiente"
 *         usuario_asignado: "Diego Solano"
 */

/**
 * @swagger
 * /api/tareas:
 *   post:
 *     summary: Registrar una nueva tarea
 *     tags: [Tareas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Task'
 *     responses:
 *       201:
 *         description: Tarea creada exitosamente
 *       400:
 *         description: Datos de entrada inválidos
 */
router.post('/', taskController.create);

/**
 * @swagger
 * /api/tareas:
 *   get:
 *     summary: Listar todas las tareas
 *     tags: [Tareas]
 *     parameters:
 *       - in: query
 *         name: usuario_asignado
 *         schema:
 *           type: string
 *         description: Filtrar por usuario asignado
 *       - in: query
 *         name: estado
 *         schema:
 *           type: string
 *           enum: [pendiente, en_progreso, completada, cancelada]
 *         description: Filtrar por estado
 *       - in: query
 *         name: prioridad
 *         schema:
 *           type: string
 *           enum: [alta, media, baja]
 *         description: Filtrar por prioridad
 *     responses:
 *       200:
 *         description: Lista de tareas obtenida exitosamente
 */
router.get('/', taskController.getAll);

/**
 * @swagger
 * /api/tareas/{id}:
 *   get:
 *     summary: Obtener una tarea por su ID
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la tarea
 *     responses:
 *       200:
 *         description: Tarea encontrada
 *       404:
 *         description: Tarea no encontrada
 */
router.get('/:id', taskController.getById);

/**
 * @swagger
 * /api/tareas/{id}:
 *   put:
 *     summary: Actualizar una tarea existente
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Task'
 *     responses:
 *       200:
 *         description: Tarea actualizada exitosamente
 *       404:
 *         description: Tarea no encontrada
 */
router.put('/:id', taskController.update);

/**
 * @swagger
 * /api/tareas/{id}:
 *   delete:
 *     summary: Eliminar una tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tarea eliminada exitosamente
 *       404:
 *         description: Tarea no encontrada
 */
router.delete('/:id', taskController.delete);

module.exports = router;
