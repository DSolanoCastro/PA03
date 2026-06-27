// ============================================================
// Repository: taskRepository
// Capa de acceso a datos — interactúa directamente con el ORM
// Patrón Repository para desacoplar la lógica de persistencia
// ============================================================
const { Op } = require('sequelize');
const Task = require('../models/Task');

class TaskRepository {

  // Crear una nueva tarea
  async create(taskData) {
    return await Task.create(taskData);
  }

  // Obtener todas las tareas con filtros opcionales
  async findAll(filters = {}) {
    const where = {};

    if (filters.usuario_asignado) {
      where.usuario_asignado = { [Op.like]: `%${filters.usuario_asignado}%` };
    }
    if (filters.estado) {
      where.estado = filters.estado;
    }
    if (filters.prioridad) {
      where.prioridad = filters.prioridad;
    }

    return await Task.findAll({
      where,
      order: [['created_at', 'DESC']],
    });
  }

  // Obtener una tarea por su ID
  async findById(id) {
    return await Task.findByPk(id);
  }

  // Actualizar una tarea existente
  async update(id, taskData) {
    const task = await Task.findByPk(id);
    if (!task) return null;
    return await task.update(taskData);
  }

  // Eliminar una tarea
  async delete(id) {
    const task = await Task.findByPk(id);
    if (!task) return false;
    await task.destroy();
    return true;
  }
}

module.exports = new TaskRepository();
