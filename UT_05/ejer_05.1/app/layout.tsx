import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guía del centro",
  description: "Aulas y servicios del centro",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
        <header className="bg-zinc-900 px-6 py-4 text-white">
          <nav aria-label="Principal" className="flex gap-6">
            <Link href="/">Inicio</Link>
            <Link href="/aulas">Aulas</Link>
            <Link href="/sobre">Sobre la guía</Link>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
          {children}
        </main>
        <footer className="px-6 py-4 text-center text-sm text-zinc-500">
          Guía del centro · Práctica de iniciación a Next.js
        </footer>
      </body>
    </html>
  );
}