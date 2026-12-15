import { obtenerPelicula } from "@/lib/filmoteca";
import { ETIQUETAS_GENERO } from "@/lib/tipos";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PropsPaginaDetallePelicula {
    params: Promise<{ id: string }>;
}

export default async function PaginaDetallePelicula({
    params,
}: PropsPaginaDetallePelicula) {
    const { id } = await params;
    const pelicula = obtenerPelicula(Number(id));

    if (!pelicula) {
        notFound();
    }

    return (
        <>
            <h1 className="mb-2 text-3xl font-bold">{pelicula.titulo}</h1>
            <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt className="font-medium">Director</dt>
                <dd>{pelicula.director}</dd>
                <dt className="font-medium">Género</dt>
                <dd>{ETIQUETAS_GENERO[pelicula.genero]}</dd>
                <dt className="font-medium">Duración</dt>
                <dd>{pelicula.duracion} min</dd>
                <dt className="font-medium">Año</dt>
                <dd>{pelicula.anio}</dd>
            </dl>
            <Link href="/peliculas" className="underline underline-offset-4">
                Volver a la cartelera
            </Link>
        </>
    );
}