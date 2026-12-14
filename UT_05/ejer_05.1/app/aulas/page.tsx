import FiltroTipo from "@/app/componentes/FiltroTipo";
import TarjetaAula from "@/app/componentes/TarjetaAula";
import { obtenerAulas } from "@/lib/datos";
import { esTipo } from "@/lib/tipos";
import EtiquetaTipo from "../componentes/EtiquetaTipo";

interface PropsPaginaAulas {
  searchParams: Promise<{ tipo?: string | string[] }>;
}

export default async function PaginaAulas({ searchParams }: PropsPaginaAulas) {
  const { tipo } = await searchParams;
  const tipoFiltro = esTipo(tipo) ? tipo : undefined;
  const aulas = obtenerAulas(tipoFiltro);

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Aulas</h1>
      <FiltroTipo actual={tipoFiltro} />
      <p className="mb-4 text-sm text-zinc-600">
        {aulas.length} {aulas.length === 1 ? "resultado" : "resultados"}
      </p>
      <ul className="grid gap-4">
        {aulas.map((aula) => (
          <li key={aula.id}>
            <TarjetaAula aula={aula} />
            <p className="mb-4">
              <EtiquetaTipo tipo={aula.tipo} />
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
