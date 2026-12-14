import TarjetaAula from "../componentes/TarjetaAula";

const aulas = [
  { nombre: "Aula 101", planta: 1, capacidad: 30 },
  { nombre: "Aula 204", planta: 2, capacidad: 24 },
  { nombre: "Taller de informática", planta: 0, capacidad: 20 },
];

export default function PaginaAulas() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Aulas</h1>
      <ul className="grid gap-4">
        {aulas.map((aula) => (
          <li key={aula.nombre}>
            <TarjetaAula
              nombre={aula.nombre}
              planta={aula.planta}
              capacidad={aula.capacidad}
            />
          </li>
        ))}
      </ul>
    </>
  );
}