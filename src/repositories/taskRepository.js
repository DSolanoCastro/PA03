// ============================================================
// Repository: taskRepository
// Capa de acceso a datos — interactúa con MongoDB via Mongoose
// Patrón Repository para desacoplar la lógica de persistencia
// ============================================================
const Task = require('../models/Task');

class TaskRepository {

  // Crear una nueva tarea
  async create(taskData) {
    const task = new Task(taskData);
    return await task.save();
  }

  // Obtener todas las tareas con filtros opcionales
  async findAll(filters = {}) {
    const query = {};

    if (filters.usuario_asignado) {
      query.usuario_asignado = { $regex: filters.usuario_asignado, $options: 'i' };
    }
    if (filters.estado) {
      query.estado = filters.estado;
    }
    if (filters.prioridad) {
      query.prioridad = filters.prioridad;
    }

    return await Task.find(query).sort({ created_at: -1 });
  }

  // Obtener una tarea por su ID
  async findById(id) {
    return await Task.findById(id);
  }

  // Actualizar una tarea existente
  async update(id, taskData) {
    return await Task.findByIdAndUpdate(id, taskData, {
      new: true,
      runValidators: true,
    });
  }

  // Eliminar una tarea
  async delete(id) {
    const task = await Task.findByIdAndDelete(id);
    return task !== null;
  }
}

module.exports = new TaskRepository();
