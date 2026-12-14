export const TIPOS = ["aula", "taller", "laboratorio"] as const;

export type TipoAula = (typeof TIPOS)[number];

export const ETIQUETAS_TIPO: Record<TipoAula, string> = {
  aula: "Aula",
  taller: "Taller",
  laboratorio: "Laboratorio",
};

export interface Aula {
  id: number;
  nombre: string;
  planta: number;
  capacidad: number;
  tipo: TipoAula;
}

export function esTipo(valor: unknown): valor is TipoAula {
  return (
    typeof valor === "string" && (TIPOS as readonly string[]).includes(valor)
  );
}