// ============================================================
// Server: Punto de entrada de la aplicación
// Conecta a MongoDB Atlas y levanta el servidor HTTP
// ============================================================
require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Conectar a MongoDB Atlas
    await connectDB();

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
