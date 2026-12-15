
import { esGenero } from "@/lib/tipos";
import TarjetaPelicula from "../componentes/TarjetaPelicula";
import FiltroGenero from "../componentes/FiltroGenero";
import { obtenerPeliculas } from "@/lib/filmoteca";

interface PropsPaginaPelicula {
  searchParams: Promise<{ genero?: string | string[] }>;
}

export default async function PaginaLibros({ searchParams }: PropsPaginaPelicula) {
  const { genero } = await searchParams;
  const generoFiltro = esGenero(genero) ? genero : undefined;
  const peliculas = obtenerPeliculas(generoFiltro);

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Películas</h1>
      <FiltroGenero actual={generoFiltro}></FiltroGenero>
      <p className="mb-4 text-sm text-zinc-600">
        {peliculas.length} {peliculas.length === 1 ? "película" : "películas"}
      </p>
      <ul className="grid gap-4">
        {peliculas.map((pelicula) => (
          <li key={pelicula.id}>
            <TarjetaPelicula pelicula={pelicula} />
          </li>
        ))}
      </ul>
    </>
  );
}


