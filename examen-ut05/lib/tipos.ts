// Tipos del examen. Ya vienen hechos; en la parte 1 solo añadirás `esGenero`.
export const GENEROS = ["novela", "ciencia-ficcion", "divulgacion"] as const;

export type Genero = (typeof GENEROS)[number];

export const ETIQUETAS_GENERO: Record<Genero, string> = {
  novela: "Novela",
  "ciencia-ficcion": "Ciencia ficción",
  divulgacion: "Divulgación",
};

export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  genero: Genero;
  paginas: number;
  anio: number;
}

// TODO (parte 1): escribe aquí la guarda de tipos `esGenero`.
export function esGenero(valor: unknown): valor is Genero {
  return (
    typeof valor === "string" && (GENEROS as readonly string[]).includes(valor)
  );
}