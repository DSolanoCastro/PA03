// ============================================================
// Configuración de la Base de Datos - Sequelize + SQLite
// Patrón: Singleton para la conexión
// ============================================================
const { Sequelize } = require('sequelize');
const path = require('path');

const env = process.env.NODE_ENV || 'development';

const sequelize = new Sequelize({
  dialect: process.env.DB_DIALECT || 'sqlite',
  storage: env === 'test'
    ? ':memory:'
    : path.resolve(__dirname, '../../', process.env.DB_STORAGE || 'taskflow.sqlite'),
  logging: env === 'development' ? console.log : false,
  define: {
    timestamps: true,
    underscored: true,
  },
});

module.exports = sequelize;
