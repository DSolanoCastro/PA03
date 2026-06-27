// ============================================================
// Controller: taskController
// Capa de presentación — maneja las solicitudes HTTP
// ============================================================
const taskService = require('../services/taskService');

class TaskController {

  // POST /api/tareas — Registrar una nueva tarea
  async create(req, res, next) {
    try {
      const task = await taskService.createTask(req.body);
      res.status(201).json({
        success: true,
        message: 'Tarea creada exitosamente',
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  // GET /api/tareas — Listar todas las tareas (con filtros)
  async getAll(req, res, next) {
    try {
      const filters = {
        usuario_asignado: req.query.usuario_asignado,
        estado: req.query.estado,
        prioridad: req.query.prioridad,
      };
      const tasks = await taskService.getAllTasks(filters);
      res.json({
        success: true,
        count: tasks.length,
        data: tasks,
      });
    } catch (error) {
      next(error);
    }
  }

  // GET /api/tareas/:id — Obtener tarea por ID
  async getById(req, res, next) {
    try {
      const task = await taskService.getTaskById(req.params.id);
      res.json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  // PUT /api/tareas/:id — Actualizar tarea
  async update(req, res, next) {
    try {
      const task = await taskService.updateTask(req.params.id, req.body);
      res.json({
        success: true,
        message: 'Tarea actualizada exitosamente',
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  // DELETE /api/tareas/:id — Eliminar tarea
  async delete(req, res, next) {
    try {
      await taskService.deleteTask(req.params.id);
      res.json({
        success: true,
        message: 'Tarea eliminada exitosamente',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TaskController();
