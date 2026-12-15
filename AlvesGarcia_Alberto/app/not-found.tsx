import Link from "next/link";

export default function NoEncontrada() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Página no encontrada</h1>
      <p className="mb-4">La dirección que has escrito no existe.</p>
      <Link href="/peliculas" className="underline underline-offset-4">
        Volver a la cartelera
      </Link>
    </>
  );
}