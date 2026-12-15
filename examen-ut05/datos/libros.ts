// DATOS DEL EXAMEN. No cambies el contenido del array.

import { Genero, Libro } from "@/lib/tipos";

// Solo en la parte 1 podrás añadir el tipo `Libro` a la declaración.
export const libros: Libro[] = [
  {
    id: 1,
    titulo: "El faro de cristal",
    autor: "Marta Olmedo",
    genero: "novela",
    paginas: 312,
    anio: 2019,
  },
  {
    id: 2,
    titulo: "Algoritmos en el desierto",
    autor: "Iker Valdés",
    genero: "ciencia-ficcion",
    paginas: 275,
    anio: 2021,
  },
  {
    id: 3,
    titulo: "Breve historia de los datos",
    autor: "Lucía Ferrer",
    genero: "divulgacion",
    paginas: 198,
    anio: 2022,
  },
  {
    id: 4,
    titulo: "La casa de los pasos",
    autor: "Andrés Quiroga",
    genero: "novela",
    paginas: 354,
    anio: 2016,
  },
  {
    id: 5,
    titulo: "Colonia Marte-7",
    autor: "Noa Beltrán",
    genero: "ciencia-ficcion",
    paginas: 410,
    anio: 2018,
  },
  {
    id: 6,
    titulo: "Cómo piensan las máquinas",
    autor: "Raúl Cantero",
    genero: "divulgacion",
    paginas: 224,
    anio: 2023,
  },
  {
    id: 7,
    titulo: "Cartas desde el último tren",
    autor: "Elena Pastor",
    genero: "novela",
    paginas: 268,
    anio: 2020,
  },
  {
    id: 8,
    titulo: "El jardín de los androides",
    autor: "Sergio Lamas",
    genero: "ciencia-ficcion",
    paginas: 189,
    anio: 2015,
  },
];

export function obtenerLibros(genero?: Genero): Libro[] {
  if (!genero) {
    return libros;
  }
  return libros.filter((libro) => libro.genero === genero);
}

export function obtenerLibro(id: number): Libro | undefined {
  return libros.find((libro) => libro.id === id);
}