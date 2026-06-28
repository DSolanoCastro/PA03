// ============================================================
// Middleware: Manejo centralizado de errores
// Captura errores de validación de Mongoose y errores de negocio
// ============================================================

const errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV !== 'test') {
    console.error(`[ERROR] ${err.message}`);
  }

  // Errores de validación de Mongoose
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: messages,
    });
  }

  // Error de ID inválido en MongoDB (CastError)
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return res.status(400).json({
      success: false,
      message: 'ID de tarea inválido',
    });
  }

  // Errores de clave duplicada en MongoDB
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Registro duplicado',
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
