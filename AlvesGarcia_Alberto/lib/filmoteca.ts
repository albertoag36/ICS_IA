import { peliculas } from "@/datos/peliculas";
import { Genero, Pelicula } from "./tipos";

export function obtenerPeliculas(genero?: Genero): Pelicula[] {
  if (!genero) {
    return peliculas;
  }
  return peliculas.filter((pelicula) => pelicula.genero === genero);
}

export function obtenerPelicula(id: number): Pelicula | undefined {
  return peliculas.find((pelicula) => pelicula.id === id);
}