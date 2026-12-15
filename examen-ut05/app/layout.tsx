import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Biblioteca del centro",
  description: "Plantilla del examen de Next.js",
};

// TODO (parte 2): añade una cabecera con la navegación y el título de la página.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-zinc-50 text-zinc-900">
        <header className="bg-zinc-900 px-6 py-4 text-white">
          <nav aria-label="Principal" className="mx-auto flex max-w-3xl gap-6">
            <Link className="hover:underline" href="/">Inicio</Link>
            <Link className="hover:underline" href="/libros">Libros</Link>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-3xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
