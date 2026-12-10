import Producto from '../models/Producto.js';
 
export async function listar(req, res) {
  const productos = await Producto.find({ activo: true })
    .sort({ nombre: 1 });
  res.json(productos);
}
 
export async function obtener(req, res) {
  const producto = await Producto.findById(req.params.id);
  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.json(producto);
}
 
export async function crear(req, res) {
  const { codigo, nombre, categoria, marca, precio, stock,
    proveedorCodigo } = req.body ?? {};
  if (
    typeof codigo !== 'string' || !codigo.trim() ||
    typeof nombre !== 'string' || !nombre.trim() ||
    typeof categoria !== 'string' || !categoria.trim() ||
    typeof precio !== 'number' || !Number.isFinite(precio) ||
    precio < 0 || !Number.isInteger(stock) || stock < 0
  ) {
    return res.status(400).json({ mensaje: 'Datos inválidos' });
  }
  const producto = await Producto.create({
    codigo, nombre, categoria, marca, precio, stock, proveedorCodigo
  });
  res.status(201).json(producto);
}
 
export async function actualizar(req, res) {
  const cambios = {};
  const { precio, stock } = req.body ?? {};
  if (precio !== undefined) {
    if (typeof precio !== 'number' || !Number.isFinite(precio) ||
        precio < 0) {
      return res.status(400).json({ mensaje: 'Precio inválido' });
    }
    cambios.precio = precio;
  }
  if (stock !== undefined) {
    if (!Number.isInteger(stock) || stock < 0) {
      return res.status(400).json({ mensaje: 'Stock inválido' });
    }
    cambios.stock = stock;
  }
  if (Object.keys(cambios).length === 0) {
    return res.status(400).json({ mensaje: 'No existen cambios válidos' });
  }
  const producto = await Producto.findByIdAndUpdate(
    req.params.id, { $set: cambios }, { new: true, runValidators: true }
  );
  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.json(producto);
}
 
export async function eliminar(req, res) {
  const producto = await Producto.findByIdAndDelete(req.params.id);
  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }
  res.status(204).end();
}
