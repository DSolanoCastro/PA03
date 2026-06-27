// ============================================================
// Pruebas de Integración — Endpoints de la API
// Validan el flujo completo: HTTP → Controller → Service → MongoDB
// Usan MongoDB Memory Server para aislamiento total
// ============================================================
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../../src/app');
const Task = require('../../src/models/Task');

let mongoServer;

// Levantar MongoDB en memoria antes de las pruebas
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
}, 30000);

// Limpiar colección antes de cada suite
beforeEach(async () => {
  await Task.deleteMany({});
});

// Desconectar y detener el servidor en memoria
afterAll(async () => {
  await mongoose.connection.close();
  await mongoServer.stop();
}, 15000);

describe('API de Tareas - Pruebas de Integración', () => {

  let tareaId;

  // ── POST /api/tareas ──
  describe('POST /api/tareas', () => {
    test('debe crear una tarea nueva y retornar 201', async () => {
      const res = await request(app)
        .post('/api/tareas')
        .send({
          titulo: 'Diseñar interfaz de login',
          descripcion: 'Crear mockups del módulo de autenticación',
          prioridad: 'alta',
          estado: 'pendiente',
          usuario_asignado: 'Diego Solano',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('_id');
      expect(res.body.data.titulo).toBe('Diseñar interfaz de login');
      tareaId = res.body.data._id;
    });

    test('debe crear una segunda tarea para pruebas de filtrado', async () => {
      const res = await request(app)
        .post('/api/tareas')
        .send({
          titulo: 'Implementar API de reportes',
          descripcion: 'Desarrollar endpoints para generación de reportes',
          prioridad: 'media',
          estado: 'en_progreso',
          usuario_asignado: 'Juan Pérez',
        });

      expect(res.statusCode).toBe(201);
    });

    test('debe retornar 400 si falta el título', async () => {
      const res = await request(app)
        .post('/api/tareas')
        .send({
          descripcion: 'Sin título',
          usuario_asignado: 'Diego',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    test('debe retornar 400 si falta el usuario asignado', async () => {
      const res = await request(app)
        .post('/api/tareas')
        .send({
          titulo: 'Tarea sin usuario',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  // ── GET /api/tareas ──
  describe('GET /api/tareas', () => {
    beforeEach(async () => {
      await Task.create([
        { titulo: 'Tarea A', prioridad: 'alta', estado: 'pendiente', usuario_asignado: 'Diego Solano' },
        { titulo: 'Tarea B', prioridad: 'media', estado: 'en_progreso', usuario_asignado: 'Juan Pérez' },
      ]);
    });

    test('debe listar todas las tareas', async () => {
      const res = await request(app).get('/api/tareas');

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(2);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    test('debe filtrar tareas por estado', async () => {
      const res = await request(app).get('/api/tareas?estado=en_progreso');

      expect(res.statusCode).toBe(200);
      res.body.data.forEach((task) => {
        expect(task.estado).toBe('en_progreso');
      });
    });

    test('debe filtrar tareas por prioridad', async () => {
      const res = await request(app).get('/api/tareas?prioridad=alta');

      expect(res.statusCode).toBe(200);
      res.body.data.forEach((task) => {
        expect(task.prioridad).toBe('alta');
      });
    });

    test('debe filtrar tareas por usuario asignado', async () => {
      const res = await request(app).get('/api/tareas?usuario_asignado=Diego');

      expect(res.statusCode).toBe(200);
      expect(res.body.data.length).toBe(1);
    });
  });

  // ── GET /api/tareas/:id ──
  describe('GET /api/tareas/:id', () => {
    test('debe obtener una tarea por ID', async () => {
      const task = await Task.create({
        titulo: 'Tarea para buscar',
        usuario_asignado: 'Diego',
      });

      const res = await request(app).get(`/api/tareas/${task._id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.data.titulo).toBe('Tarea para buscar');
    });

    test('debe retornar 404 si la tarea no existe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).get(`/api/tareas/${fakeId}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  // ── PUT /api/tareas/:id ──
  describe('PUT /api/tareas/:id', () => {
    test('debe actualizar una tarea existente', async () => {
      const task = await Task.create({
        titulo: 'Tarea original',
        usuario_asignado: 'Diego',
      });

      const res = await request(app)
        .put(`/api/tareas/${task._id}`)
        .send({
          titulo: 'Tarea actualizada',
          estado: 'en_progreso',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.titulo).toBe('Tarea actualizada');
      expect(res.body.data.estado).toBe('en_progreso');
    });

    test('debe retornar 404 si la tarea no existe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .put(`/api/tareas/${fakeId}`)
        .send({ titulo: 'No existe' });

      expect(res.statusCode).toBe(404);
    });
  });

  // ── DELETE /api/tareas/:id ──
  describe('DELETE /api/tareas/:id', () => {
    test('debe eliminar una tarea existente', async () => {
      const task = await Task.create({
        titulo: 'Tarea a eliminar',
        usuario_asignado: 'Diego',
      });

      const res = await request(app).delete(`/api/tareas/${task._id}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Tarea eliminada exitosamente');
    });

    test('debe retornar 404 si la tarea ya fue eliminada', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).delete(`/api/tareas/${fakeId}`);

      expect(res.statusCode).toBe(404);
    });
  });

  // ── Ruta raíz ──
  describe('GET /', () => {
    test('debe retornar info de la API', async () => {
      const res = await request(app).get('/');

      expect(res.statusCode).toBe(200);
      expect(res.body.application).toBe('TaskFlow Solutions API');
    });
  });

  // ── Ruta no encontrada ──
  describe('Ruta inexistente', () => {
    test('debe retornar 404 para rutas no definidas', async () => {
      const res = await request(app).get('/api/ruta-inexistente');

      expect(res.statusCode).toBe(404);
    });
  });
});
