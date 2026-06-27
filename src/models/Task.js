// ============================================================
// Modelo: Task (Tarea)
// Define el esquema de datos de una tarea colaborativa
// Base de datos: MongoDB (colección: tareas)
// ============================================================
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título es obligatorio'],
    trim: true,
    minlength: [3, 'El título debe tener al menos 3 caracteres'],
    maxlength: [150, 'El título no puede exceder 150 caracteres'],
  },
  descripcion: {
    type: String,
    default: '',
    trim: true,
  },
  prioridad: {
    type: String,
    enum: {
      values: ['alta', 'media', 'baja'],
      message: 'La prioridad debe ser: alta, media o baja',
    },
    default: 'media',
  },
  estado: {
    type: String,
    enum: {
      values: ['pendiente', 'en_progreso', 'completada', 'cancelada'],
      message: 'El estado debe ser: pendiente, en_progreso, completada o cancelada',
    },
    default: 'pendiente',
  },
  usuario_asignado: {
    type: String,
    required: [true, 'El usuario asignado es obligatorio'],
    trim: true,
  },
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  collection: 'tareas',
  versionKey: false,
});

module.exports = mongoose.model('Task', taskSchema);
