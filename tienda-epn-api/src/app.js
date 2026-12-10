import express from 'express';
import cors from 'cors';
import productoRoutes from './routes/producto.routes.js';
 
const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json({ limit: '32kb' }));
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Tienda EPN', version: '1.0' });
});
app.use('/api/productos', productoRoutes);
 
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.name === 'ValidationError' ||
      error.name === 'CastError' || error.code === 121 ||
      error.status === 400) {
    return res.status(400).json({ mensaje: 'Datos inválidos' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ mensaje: 'El código ya existe' });
  }
  if (error.status === 413) {
    return res.status(413).json({
      mensaje: 'Solicitud demasiado grande'
    });
  }
  console.error(error.message);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});
export default app;
