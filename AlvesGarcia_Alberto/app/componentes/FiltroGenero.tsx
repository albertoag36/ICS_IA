"use client";

import type { ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { ETIQUETAS_GENERO, Genero, GENEROS } from "@/lib/tipos";

interface PropsFiltroGenero {
    actual?: Genero;
}

export default function FiltroGenero({ actual }: PropsFiltroGenero) {
    const router = useRouter();

    function manejarCambio(e: ChangeEvent<HTMLSelectElement>) {
        const valor = e.target.value;
        router.push(valor ? `/peliculas?genero=${valor}` : "/peliculas");
    }

    return (
        <div className="mb-6 flex items-center gap-2">
            <label htmlFor="filtro-genero" className="font-medium">
                Género
            </label>
            <select
                id="filtro-genero"
                value={actual ?? ""}
                onChange={manejarCambio}
                className="rounded border border-zinc-300 bg-white px-2 py-1"
            >
                <option value="">Todos</option>
                {GENEROS.map((genero) => (
                    <option key={genero} value={genero}>
                        {ETIQUETAS_GENERO[genero]}
                    </option>
                ))}
            </select>
        </div>
    );
}