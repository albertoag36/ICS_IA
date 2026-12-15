import Link from "next/link";

// TODO (parte 2): completa la página de inicio.
export default function PaginaInicio() {
  return (
    <>
      <h1 className="text-3xl font-bold">Biblioteca del centro</h1>
      <p>Bienvenido.</p>
      <Link href="/libros">Ver el catálogo</Link>
    </>
  );
}