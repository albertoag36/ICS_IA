import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerAula } from "@/lib/datos";

interface PropsPaginaDetalleAula {
  params: Promise<{ id: string }>;
}

export default async function PaginaDetalleAula({
  params,
}: PropsPaginaDetalleAula) {
  const { id } = await params;
  const aula = obtenerAula(Number(id));

  if (!aula) {
    notFound();
  }

  return (
    <>
      <h1 className="mb-2 text-3xl font-bold">{aula.nombre}</h1>
      <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="font-medium">Planta</dt>
        <dd>{aula.planta}</dd>
        <dt className="font-medium">Capacidad</dt>
        <dd>{aula.capacidad} personas</dd>
      </dl>
      <Link href="/aulas" className="underline underline-offset-4">
        Volver a las aulas
      </Link>
    </>
  );
}