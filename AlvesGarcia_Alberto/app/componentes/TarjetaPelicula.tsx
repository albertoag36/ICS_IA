import { ETIQUETAS_GENERO, Pelicula } from "@/lib/tipos";
import Link from "next/link";

interface PropsTarjetaPelicula {
    pelicula: Pelicula;
}

export default function TarjetaAula({ pelicula }: PropsTarjetaPelicula) {
    return (
        <article className="rounded-lg border border-zinc-300 bg-white p-4">
            <h2 className="text-xl font-semibold">
                <Link className="underline-offset-4 hover:underline" href={`/peliculas/${pelicula.id}`}>{pelicula.titulo}</Link>
            </h2>
            <p>Director: {pelicula.director}</p>
            <p className="text-sm text-zinc-600">Genero: {ETIQUETAS_GENERO[pelicula.genero]} · Duración: {pelicula.duracion} min · Año: {pelicula.anio}</p>
        </article>
    );
}
