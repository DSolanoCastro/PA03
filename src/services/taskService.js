// ============================================================
// Service: taskService
// Capa de lógica de negocio — validaciones y reglas del dominio
// ============================================================
const taskRepository = require('../repositories/taskRepository');

class TaskService {

  // Crear tarea con validación de negocio
  async createTask(taskData) {
    const { titulo, usuario_asignado } = taskData;

    if (!titulo || titulo.trim().length < 3) {
      const error = new Error('El título es obligatorio y debe tener al menos 3 caracteres');
      error.status = 400;
      throw error;
    }

    if (!usuario_asignado || usuario_asignado.trim() === '') {
      const error = new Error('El usuario asignado es obligatorio');
      error.status = 400;
      throw error;
    }

    return await taskRepository.create({
      titulo: titulo.trim(),
      descripcion: taskData.descripcion || '',
      prioridad: taskData.prioridad || 'media',
      estado: taskData.estado || 'pendiente',
      usuario_asignado: usuario_asignado.trim(),
    });
  }

  // Obtener todas las tareas, con filtros opcionales
  async getAllTasks(filters = {}) {
    return await taskRepository.findAll(filters);
  }

  // Obtener una tarea por ID
  async getTaskById(id) {
    const task = await taskRepository.findById(id);
    if (!task) {
      const error = new Error(`No se encontró la tarea con ID ${id}`);
      error.status = 404;
      throw error;
    }
    return task;
  }

  // Actualizar una tarea existente
  async updateTask(id, taskData) {
    const task = await taskRepository.update(id, taskData);
    if (!task) {
      const error = new Error(`No se encontró la tarea con ID ${id}`);
      error.status = 404;
      throw error;
    }
    return task;
  }

  // Eliminar una tarea
  async deleteTask(id) {
    const deleted = await taskRepository.delete(id);
    if (!deleted) {
      const error = new Error(`No se encontró la tarea con ID ${id}`);
      error.status = 404;
      throw error;
    }
    return true;
  }
}

module.exports = new TaskService();
