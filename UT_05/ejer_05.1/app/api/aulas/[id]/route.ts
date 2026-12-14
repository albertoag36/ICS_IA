import { NextResponse } from "next/server";
import { obtenerAula } from "@/lib/datos";

interface PropsRutaAula {
  params: Promise<{ id: string }>;
}

export async function GET(_peticion: Request, { params }: PropsRutaAula) {
  const { id } = await params;
  const aula = obtenerAula(Number(id));

  if (!aula) {
    return NextResponse.json(
      { error: `No existe el aula${id}` },
      { status: 404 },
    );
  }

  return NextResponse.json(aula);
}