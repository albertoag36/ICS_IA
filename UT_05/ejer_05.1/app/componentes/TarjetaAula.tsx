import Link from "next/link";
import EtiquetaTipo from "@/app/componentes/EtiquetaTipo";
import type { Aula } from "@/lib/tipos";

interface PropsTarjetaAula {
  aula: Aula;
}

export default function TarjetaAula({ aula }: PropsTarjetaAula) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="text-xl font-semibold">
        <Link href={`/aulas/${aula.id}`}>{aula.nombre}</Link>
      </h2>
      <EtiquetaTipo tipo={aula.tipo} />
    </div>
  );
}
