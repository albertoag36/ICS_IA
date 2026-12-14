import { Aula, TipoAula } from "@/lib/tipos";

const aulas: Aula[] = [
  { id: 1, nombre: "Aula 101", planta: 1, capacidad: 30, tipo: "aula" },
  { id: 2, nombre: "Aula 204", planta: 2, capacidad: 24, tipo: "aula" },
  { id: 3, nombre: "Taller de informática", planta: 0, capacidad: 20, tipo: "taller" },
  { id: 4, nombre: "Laboratorio de redes", planta: 0, capacidad: 16, tipo: "laboratorio" },
  { id: 5, nombre: "Aula 305", planta: 3, capacidad: 28, tipo: "aula" },
];

export function obtenerAulas(tipo?: TipoAula): Aula[] {
  if (!tipo) {
    return aulas;
  }
  return aulas.filter((aula) => aula.tipo === tipo);
}

export function obtenerAula(id: number): Aula | undefined {
  return aulas.find((aula) => aula.id === id);
}