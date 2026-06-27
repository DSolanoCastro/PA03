// ============================================================
// Middleware: Manejo centralizado de errores
// Captura errores de validación del ORM y errores de negocio
// ============================================================

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  // Errores de validación de Sequelize
  if (err.name === 'SequelizeValidationError') {
    const messages = err.errors.map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: messages,
    });
  }

  // Errores de restricción única de Sequelize
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      success: false,
      message: 'Registro duplicado',
      errors: err.errors.map((e) => e.message),
    });
  }

  // Errores personalizados con código de estado
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Error interno del servidor',
  });
};

module.exports = errorHandler;
