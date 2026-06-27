// ============================================================
// Server: Punto de entrada de la aplicación
// Sincroniza la base de datos y levanta el servidor HTTP
// ============================================================
require('dotenv').config();
const app = require('./src/app');
const sequelize = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Sincronizar modelos con la base de datos (crear tablas si no existen)
    await sequelize.sync({ force: false });
    console.log('✅ Base de datos sincronizada correctamente');

    app.listen(PORT, () => {
      console.log(`🚀 TaskFlow API corriendo en http://localhost:${PORT}`);
      console.log(`📄 Documentación Swagger: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
}

startServer();
