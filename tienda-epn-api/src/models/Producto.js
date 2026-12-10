import mongoose from 'mongoose';
 
const productoSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true, trim: true },
  nombre: { type: String, required: true, trim: true },
  categoria: { type: String, required: true },
  marca: { type: String },
  precio: { type: Number, required: true, min: 0 },
  stock: {
    type: Number, required: true, min: 0,
    validate: {
      validator: Number.isInteger,
      message: 'El stock debe ser entero'
    }
  },
  activo: { type: Boolean, default: true },
  proveedorCodigo: { type: String },
  caracteristicas: { type: mongoose.Schema.Types.Mixed },
  etiquetas: { type: [String], default: [] },
  fechaRegistro: { type: Date, default: Date.now }
}, { collection: 'productos', versionKey: false, autoIndex: false });
 
export default mongoose.model('Producto', productoSchema);
