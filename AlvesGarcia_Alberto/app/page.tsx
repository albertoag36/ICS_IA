import Link from "next/link";

// TODO (parte 2): completa la página de inicio.
export default function PaginaInicio() {
  return (
    <>
      <h1 className="text-3xl font-bold">Filmoteca del centro</h1>
      <p>Bienvenido. Aquí encontrarás las películas del centro.</p>
      <Link className="hover:underline" href="/peliculas">Ver la cartelera</Link>
    </>
  );
}
