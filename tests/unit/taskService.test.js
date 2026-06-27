// ============================================================
// Pruebas Unitarias — taskService
// Validan la lógica de negocio de forma aislada
// ============================================================
const taskService = require('../../src/services/taskService');
const taskRepository = require('../../src/repositories/taskRepository');

// Mock del repositorio para aislar la capa de servicio
jest.mock('../../src/repositories/taskRepository');

describe('TaskService - Pruebas Unitarias', () => {

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ── Crear tarea ──
  describe('createTask', () => {
    test('debe crear una tarea con datos válidos', async () => {
      const taskData = {
        titulo: 'Tarea de prueba',
        descripcion: 'Descripción de prueba',
        prioridad: 'alta',
        estado: 'pendiente',
        usuario_asignado: 'Diego Solano',
      };
      const mockResult = { _id: '507f1f77bcf86cd799439011', ...taskData };
      taskRepository.create.mockResolvedValue(mockResult);

      const result = await taskService.createTask(taskData);

      expect(result).toEqual(mockResult);
      expect(taskRepository.create).toHaveBeenCalledTimes(1);
    });

    test('debe lanzar error si el título tiene menos de 3 caracteres', async () => {
      await expect(
        taskService.createTask({ titulo: 'AB', usuario_asignado: 'Diego' })
      ).rejects.toThrow('El título es obligatorio y debe tener al menos 3 caracteres');
    });

    test('debe lanzar error si el título está vacío', async () => {
      await expect(
        taskService.createTask({ titulo: '', usuario_asignado: 'Diego' })
      ).rejects.toThrow('El título es obligatorio y debe tener al menos 3 caracteres');
    });

    test('debe lanzar error si falta el usuario asignado', async () => {
      await expect(
        taskService.createTask({ titulo: 'Tarea válida', usuario_asignado: '' })
      ).rejects.toThrow('El usuario asignado es obligatorio');
    });

    test('debe asignar valores por defecto a prioridad y estado', async () => {
      const taskData = { titulo: 'Tarea simple', usuario_asignado: 'Diego' };
      taskRepository.create.mockResolvedValue({ _id: '507f1f77bcf86cd799439011', ...taskData, prioridad: 'media', estado: 'pendiente' });

      await taskService.createTask(taskData);

      expect(taskRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          prioridad: 'media',
          estado: 'pendiente',
        })
      );
    });
  });

  // ── Obtener todas las tareas ──
  describe('getAllTasks', () => {
    test('debe retornar lista de tareas', async () => {
      const mockTasks = [
        { _id: '1', titulo: 'Tarea 1', usuario_asignado: 'Diego' },
        { _id: '2', titulo: 'Tarea 2', usuario_asignado: 'Juan' },
      ];
      taskRepository.findAll.mockResolvedValue(mockTasks);

      const result = await taskService.getAllTasks();

      expect(result).toHaveLength(2);
      expect(taskRepository.findAll).toHaveBeenCalledWith({});
    });

    test('debe pasar filtros al repositorio', async () => {
      taskRepository.findAll.mockResolvedValue([]);
      const filters = { estado: 'pendiente', prioridad: 'alta' };

      await taskService.getAllTasks(filters);

      expect(taskRepository.findAll).toHaveBeenCalledWith(filters);
    });
  });

  // ── Obtener tarea por ID ──
  describe('getTaskById', () => {
    test('debe retornar la tarea si existe', async () => {
      const mockTask = { _id: '507f1f77bcf86cd799439011', titulo: 'Tarea encontrada' };
      taskRepository.findById.mockResolvedValue(mockTask);

      const result = await taskService.getTaskById('507f1f77bcf86cd799439011');

      expect(result).toEqual(mockTask);
    });

    test('debe lanzar error 404 si la tarea no existe', async () => {
      taskRepository.findById.mockResolvedValue(null);

      await expect(taskService.getTaskById('507f1f77bcf86cd799439011')).rejects.toThrow(
        'No se encontró la tarea con ID 507f1f77bcf86cd799439011'
      );
    });
  });

  // ── Actualizar tarea ──
  describe('updateTask', () => {
    test('debe actualizar una tarea existente', async () => {
      const mockUpdated = { _id: '507f1f77bcf86cd799439011', titulo: 'Tarea actualizada' };
      taskRepository.update.mockResolvedValue(mockUpdated);

      const result = await taskService.updateTask('507f1f77bcf86cd799439011', { titulo: 'Tarea actualizada' });

      expect(result.titulo).toBe('Tarea actualizada');
    });

    test('debe lanzar error 404 si la tarea no existe', async () => {
      taskRepository.update.mockResolvedValue(null);

      await expect(
        taskService.updateTask('507f1f77bcf86cd799439011', { titulo: 'No existe' })
      ).rejects.toThrow('No se encontró la tarea con ID 507f1f77bcf86cd799439011');
    });
  });

  // ── Eliminar tarea ──
  describe('deleteTask', () => {
    test('debe eliminar una tarea existente', async () => {
      taskRepository.delete.mockResolvedValue(true);

      const result = await taskService.deleteTask('507f1f77bcf86cd799439011');

      expect(result).toBe(true);
    });

    test('debe lanzar error 404 si la tarea no existe', async () => {
      taskRepository.delete.mockResolvedValue(false);

      await expect(taskService.deleteTask('507f1f77bcf86cd799439011')).rejects.toThrow(
        'No se encontró la tarea con ID 507f1f77bcf86cd799439011'
      );
    });
  });
});
