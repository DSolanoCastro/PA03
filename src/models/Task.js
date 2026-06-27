// ============================================================
// Modelo: Task (Tarea)
// Define la estructura de datos de una tarea colaborativa
// ============================================================
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  titulo: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El título no puede estar vacío' },
      len: { args: [3, 150], msg: 'El título debe tener entre 3 y 150 caracteres' },
    },
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: '',
  },
  prioridad: {
    type: DataTypes.ENUM('alta', 'media', 'baja'),
    allowNull: false,
    defaultValue: 'media',
    validate: {
      isIn: {
        args: [['alta', 'media', 'baja']],
        msg: 'La prioridad debe ser: alta, media o baja',
      },
    },
  },
  estado: {
    type: DataTypes.ENUM('pendiente', 'en_progreso', 'completada', 'cancelada'),
    allowNull: false,
    defaultValue: 'pendiente',
    validate: {
      isIn: {
        args: [['pendiente', 'en_progreso', 'completada', 'cancelada']],
        msg: 'El estado debe ser: pendiente, en_progreso, completada o cancelada',
      },
    },
  },
  usuario_asignado: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El usuario asignado no puede estar vacío' },
    },
  },
}, {
  tableName: 'tareas',
  timestamps: true,
});

module.exports = Task;
