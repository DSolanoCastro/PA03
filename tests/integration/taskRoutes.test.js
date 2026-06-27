// ============================================================
// Pruebas de Integración — Endpoints de la API
// Validan el flujo completo: HTTP → Controller → Service → DB
// Usan base de datos SQLite en memoria para aislamiento
// ============================================================
const request = require('supertest');
const app = require('../../src/app');
const sequelize = require('../../src/config/database');

// Configurar BD en memoria antes de cada suite de tests
beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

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
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.titulo).toBe('Diseñar interfaz de login');
      tareaId = res.body.data.id;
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
    test('debe listar todas las tareas', async () => {
      const res = await request(app).get('/api/tareas');

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.count).toBeGreaterThanOrEqual(2);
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
      expect(res.body.data.length).toBeGreaterThanOrEqual(1);
    });
  });

  // ── GET /api/tareas/:id ──
  describe('GET /api/tareas/:id', () => {
    test('debe obtener una tarea por ID', async () => {
      const res = await request(app).get(`/api/tareas/${tareaId}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.data.id).toBe(tareaId);
      expect(res.body.data.titulo).toBe('Diseñar interfaz de login');
    });

    test('debe retornar 404 si la tarea no existe', async () => {
      const res = await request(app).get('/api/tareas/9999');

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  // ── PUT /api/tareas/:id ──
  describe('PUT /api/tareas/:id', () => {
    test('debe actualizar una tarea existente', async () => {
      const res = await request(app)
        .put(`/api/tareas/${tareaId}`)
        .send({
          titulo: 'Diseñar interfaz de login (v2)',
          estado: 'en_progreso',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.titulo).toBe('Diseñar interfaz de login (v2)');
      expect(res.body.data.estado).toBe('en_progreso');
    });

    test('debe retornar 404 si la tarea no existe', async () => {
      const res = await request(app)
        .put('/api/tareas/9999')
        .send({ titulo: 'No existe' });

      expect(res.statusCode).toBe(404);
    });
  });

  // ── DELETE /api/tareas/:id ──
  describe('DELETE /api/tareas/:id', () => {
    test('debe eliminar una tarea existente', async () => {
      const res = await request(app).delete(`/api/tareas/${tareaId}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Tarea eliminada exitosamente');
    });

    test('debe retornar 404 si la tarea ya fue eliminada', async () => {
      const res = await request(app).delete(`/api/tareas/${tareaId}`);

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
