import { obtenerLibros } from "@/datos/libros";
import { esGenero } from "@/lib/tipos";
import TarjetaLibro from "../componentes/TarjetaLibro";
import FiltroGenero from "../componentes/FiltrarGenero";

interface PropsPaginaLibros {
  searchParams: Promise<{ genero?: string | string[] }>;
}

export default async function PaginaLibros({ searchParams }: PropsPaginaLibros) {
  const { genero } = await searchParams;
  const generoFiltro = esGenero(genero) ? genero : undefined;
  const libros = obtenerLibros(generoFiltro);

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Libros</h1>
      <FiltroGenero actual={generoFiltro} />
      <p className="mb-4 text-sm text-zinc-600">
        {libros.length} {libros.length === 1 ? "libro" : "libros"}
      </p>
      <ul className="grid gap-4">
        {libros.map((libro) => (
          <li key={libro.id}>
            <TarjetaLibro libro={libro} />
          </li>
        ))}
      </ul>
    </>
  );
}


