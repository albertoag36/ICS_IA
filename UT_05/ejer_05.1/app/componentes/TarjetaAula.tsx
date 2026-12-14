import BotonFavorita from "./BotonFavorita";

interface PropsTarjetaAula {
  nombre: string;
  planta: number;
  capacidad: number;
}

export default function TarjetaAula({
  nombre,
  planta,
  capacidad,
}: PropsTarjetaAula) {
  return (
    <article className="rounded-lg border border-zinc-300 bg-white p-4">
      <h2 className="text-xl font-semibold">{nombre}</h2>
      <p>
        Planta {planta} · Capacidad: {capacidad} personas
      </p>
      <BotonFavorita />
    </article>
  );
}