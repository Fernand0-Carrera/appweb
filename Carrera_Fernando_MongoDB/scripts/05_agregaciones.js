// 05_agregaciones.js
// Puntos 9, 10 y 11: Relaciones con $lookup, agrupación por categoría y total de ejemplares.

const bd = db.getSiblingDB('biblioteca_epn');

print('=== Punto 9: Libros con sus autores mediante $lookup ===');
const librosConAutores = bd.libros.aggregate([
  {
    $lookup: {
      from: 'autores',
      localField: 'autorCodigo',
      foreignField: 'codigo',
      as: 'autor'
    }
  },
  { $unwind: '$autor' },
  {
    $project: {
      _id: 0,
      codigo: 1,
      titulo: 1,
      categoria: 1,
      anio: 1,
      autorNombre: '$autor.nombre',
      autorNacionalidad: '$autor.nacionalidad'
    }
  },
  { $sort: { codigo: 1 } }
]).toArray();
printjson(librosConAutores);

print('\n=== Punto 10: Agrupar libros por categoría ===');
const porCategoria = bd.libros.aggregate([
  {
    $group: {
      _id: '$categoria',
      cantidadLibros: { $sum: 1 },
      totalEjemplares: { $sum: '$ejemplares' },
      totalDisponibles: { $sum: '$disponibles' },
      anioPromedio: { $avg: '$anio' }
    }
  },
  {
    $project: {
      _id: 0,
      categoria: '$_id',
      cantidadLibros: 1,
      totalEjemplares: 1,
      totalDisponibles: 1,
      anioPromedio: { $round: ['$anioPromedio', 1] }
    }
  },
  { $sort: { cantidadLibros: -1, categoria: 1 } }
]).toArray();
printjson(porCategoria);

print('\n=== Punto 11: Calcular total global de ejemplares ===');
const totalEjemplares = bd.libros.aggregate([
  {
    $group: {
      _id: null,
      totalLibros: { $sum: 1 },
      totalEjemplares: { $sum: '$ejemplares' },
      totalDisponibles: { $sum: '$disponibles' }
    }
  },
  { $project: { _id: 0 } }
]).toArray();
printjson(totalEjemplares);
