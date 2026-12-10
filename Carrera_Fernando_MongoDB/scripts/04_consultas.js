// 04_consultas.js
// Puntos 4, 5 y 6: Consultas con filtros, operadores de comparación, proyecciones y ordenación.

const bd = db.getSiblingDB('biblioteca_epn');

function mostrarLista(docs) {
  docs.forEach(d => print('  ' + JSON.stringify(d)));
}

print('=== Punto 4: Libros de Programación ===');
const programacion = bd.libros.find(
  { categoria: 'Programación' },
  { _id: 0, codigo: 1, titulo: 1, anio: 1, disponibles: 1 }
).sort({ codigo: 1 }).toArray();
mostrarLista(programacion);
print('Total Programación:', programacion.length);

print('\n=== Punto 5: Libros publicados después de 2015 ===');
const posteriores2015 = bd.libros.find(
  { anio: { $gt: 2015 } },
  { _id: 0, codigo: 1, titulo: 1, categoria: 1, anio: 1 }
).sort({ anio: -1, codigo: 1 }).toArray();
mostrarLista(posteriores2015);
print('Total publicados después de 2015:', posteriores2015.length);

print('\n=== Punto 6: Libros disponibles (disponibles > 0) ===');
const disponibles = bd.libros.find(
  { disponibles: { $gt: 0 } },
  { _id: 0, codigo: 1, titulo: 1, ejemplares: 1, disponibles: 1 }
).sort({ disponibles: -1, codigo: 1 }).toArray();
mostrarLista(disponibles);
print('Total disponibles:', disponibles.length);

print('\n=== Consulta adicional: Programación o Bases de Datos con etiqueta "software" o "datos" ===');
const combinada = bd.libros.find(
  {
    categoria: { $in: ['Programación', 'Bases de Datos'] },
    etiquetas: { $in: ['software', 'datos'] }
  },
  { _id: 0, codigo: 1, titulo: 1, categoria: 1, etiquetas: 1 }
).sort({ codigo: 1 }).toArray();
mostrarLista(combinada);
