import { ETIQUETAS_GENERO, Libro } from "@/lib/tipos";
import Link from "next/link";

interface PropsTarjetaLibro {
    libro: Libro;
}

export default function TarjetaLibro({ libro }: PropsTarjetaLibro) {
    return (
        <article className="rounded-lg border border-zinc-300 bg-white p-4">
            <h2 className="text-xl font-semibold">
                <Link className="underline-offset-4 hover:underline" href={`/libros/${libro.id}`}>{libro.titulo}</Link>
            </h2>
            <p>Autor: {libro.autor}</p>
            <p className="text-sm text-zinc-600">Genero: {ETIQUETAS_GENERO[libro.genero]} · Número de páginas: {libro.paginas} · Año: {libro.anio}</p>
        </article>
    );
}
