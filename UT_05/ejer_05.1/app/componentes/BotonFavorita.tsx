"use client";

import { useState } from "react";

export default function BotonFavorita() {
  const [esFavorita, setEsFavorita] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={esFavorita}
      onClick={() => setEsFavorita((anterior) => !anterior)}
      className="mt-3 rounded bg-zinc-900 px-3 py-1 text-white"
    >
      {esFavorita ? "★ Favorita" : "☆ Marcar como favorita"}
    </button>
  );
}