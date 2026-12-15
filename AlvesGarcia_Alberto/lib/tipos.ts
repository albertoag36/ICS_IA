// Tipos del examen. Ya vienen hechos; en la parte 1 solo añadirás `esGenero`.
export const GENEROS = ["comedia", "drama", "documental"] as const;

export type Genero = (typeof GENEROS)[number];

export const ETIQUETAS_GENERO: Record<Genero, string> = {
  comedia: "Comedia",
  drama: "Drama",
  documental: "Documental",
};

export interface Pelicula {
  id: number;
  titulo: string;
  director: string;
  genero: Genero;
  duracion: number; // minutos
  anio: number;
}

// TODO (parte 1): escribe aquí la guarda de tipos `esGenero`.
export function esGenero(valor: unknown): valor is Genero {
  return (
    typeof valor === "string" && (GENEROS as readonly string[]).includes(valor)
  );
}