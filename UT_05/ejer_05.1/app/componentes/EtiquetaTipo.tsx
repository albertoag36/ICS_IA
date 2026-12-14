import { ETIQUETAS_TIPO, type TipoAula } from "@/lib/tipos";

const CLASES_TIPO: Record<TipoAula, string> = {
  aula: "bg-blue-100 text-blue-900",
  taller: "bg-amber-100 text-amber-900",
  laboratorio: "bg-violet-100 text-violet-900",
};

interface PropsEtiquetaTipo {
  tipo: TipoAula;
}

export default function EtiquetaTipo({ tipo }: PropsEtiquetaTipo) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-sm font-medium ${CLASES_TIPO[tipo]}`}
    >
      {ETIQUETAS_TIPO[tipo]}
    </span>
  );
}