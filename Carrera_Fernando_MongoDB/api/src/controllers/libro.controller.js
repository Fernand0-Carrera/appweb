import mongoose from 'mongoose';
import Libro from '../models/Libro.js';

function construirFiltroIdentificador(param) {
  if (mongoose.isValidObjectId(param)) {
    return { $or: [{ codigo: param }, { _id: param }] };
  }
  return { codigo: param };
}

export async function listar(req, res) {
  const filtro = {};

  if (typeof req.query.categoria === 'string' && req.query.categoria.trim()) {
    filtro.categoria = req.query.categoria.trim();
  }

  if (req.query.disponibles === 'true') {
    filtro.disponibles = { $gt: 0 };
  } else if (req.query.disponibles === 'false') {
    filtro.disponibles = 0;
  }

  const libros = await Libro.find(filtro).sort({ codigo: 1 });
  res.json(libros);
}

export async function obtener(req, res) {
  const libro = await Libro.findOne(construirFiltroIdentificador(req.params.codigo));
  if (!libro) {
    return res.status(404).json({ mensaje: 'Libro no encontrado' });
  }
  res.json(libro);
}

export async function crear(req, res) {
  const {
    codigo,
    titulo,
    autorCodigo,
    categoria,
    anio,
    ejemplares,
    disponibles,
    etiquetas
  } = req.body ?? {};

  const disp = disponibles === undefined ? ejemplares : disponibles;

  if (
    typeof codigo !== 'string' || !codigo.trim() ||
    typeof titulo !== 'string' || !titulo.trim() ||
    typeof autorCodigo !== 'string' || !autorCodigo.trim() ||
    typeof categoria !== 'string' || !categoria.trim() ||
    !Number.isInteger(anio) || anio < 1000 || anio > 2100 ||
    !Number.isInteger(ejemplares) || ejemplares < 0 ||
    !Number.isInteger(disp) || disp < 0
  ) {
    return res.status(400).json({ mensaje: 'Datos inválidos' });
  }

  if (disp > ejemplares) {
    return res.status(400).json({ mensaje: 'disponibles supera a ejemplares' });
  }

  const libro = await Libro.create({
    codigo: codigo.trim(),
    titulo: titulo.trim(),
    autorCodigo: autorCodigo.trim(),
    categoria: categoria.trim(),
    anio,
    ejemplares,
    disponibles: disp,
    etiquetas: Array.isArray(etiquetas) ? etiquetas : []
  });

  res.status(201).json(libro);
}

export async function actualizar(req, res) {
  const filtro = construirFiltroIdentificador(req.params.codigo);
  const existente = await Libro.findOne(filtro);
  if (!existente) {
    return res.status(404).json({ mensaje: 'Libro no encontrado' });
  }

  const cambios = {};
  const { titulo, categoria, anio, ejemplares, disponibles, etiquetas } = req.body ?? {};

  if (titulo !== undefined) {
    if (typeof titulo !== 'string' || !titulo.trim()) {
      return res.status(400).json({ mensaje: 'Título inválido' });
    }
    cambios.titulo = titulo.trim();
  }

  if (categoria !== undefined) {
    if (typeof categoria !== 'string' || !categoria.trim()) {
      return res.status(400).json({ mensaje: 'Categoría inválida' });
    }
    cambios.categoria = categoria.trim();
  }

  if (anio !== undefined) {
    if (!Number.isInteger(anio) || anio < 1000 || anio > 2100) {
      return res.status(400).json({ mensaje: 'Año inválido' });
    }
    cambios.anio = anio;
  }

  if (ejemplares !== undefined) {
    if (!Number.isInteger(ejemplares) || ejemplares < 0) {
      return res.status(400).json({ mensaje: 'Ejemplares inválidos' });
    }
    cambios.ejemplares = ejemplares;
  }

  if (disponibles !== undefined) {
    if (!Number.isInteger(disponibles) || disponibles < 0) {
      return res.status(400).json({ mensaje: 'Disponibles inválidos' });
    }
    cambios.disponibles = disponibles;
  }

  if (etiquetas !== undefined) {
    if (!Array.isArray(etiquetas) || !etiquetas.every(e => typeof e === 'string')) {
      return res.status(400).json({ mensaje: 'Etiquetas inválidas' });
    }
    cambios.etiquetas = etiquetas;
  }

  if (Object.keys(cambios).length === 0) {
    return res.status(400).json({ mensaje: 'No existen cambios válidos' });
  }

  const nuevosEjemplares = cambios.ejemplares ?? existente.ejemplares;
  const nuevosDisponibles = cambios.disponibles ?? existente.disponibles;

  if (nuevosDisponibles > nuevosEjemplares) {
    return res.status(400).json({ mensaje: 'disponibles supera a ejemplares' });
  }

  const actualizado = await Libro.findByIdAndUpdate(
    existente._id,
    { $set: cambios },
    { new: true, runValidators: true }
  );

  res.json(actualizado);
}

export async function eliminar(req, res) {
  const libro = await Libro.findOneAndDelete(construirFiltroIdentificador(req.params.codigo));
  if (!libro) {
    return res.status(404).json({ mensaje: 'Libro no encontrado' });
  }
  res.status(204).end();
}
