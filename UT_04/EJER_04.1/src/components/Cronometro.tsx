import { useEffect, useRef, useState } from "react";

const TICK_MS = 50;
const DECIMA_MS = 100;

function dosDigitos(n: number): string {
  return String(n).padStart(2, "0");
}
function formatear(decimas: number): string {
  const minutos = Math.floor(decimas / 600);
  const segundos = Math.floor((decimas % 600) / 10);
  return `${dosDigitos(minutos)}:${dosDigitos(segundos)}.${decimas % 10}`;
}

export default function Cronometro() {
  const [decimas, setDecimas] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const [vueltas, setVueltas] = useState<number[]>([]);

  const idIntervalo = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (idIntervalo.current !== null) {
        clearInterval(idIntervalo.current);
        idIntervalo.current = null;
      }
    };
  }, []);

  function pararTemporizador() {
    if (idIntervalo.current !== null) {
      clearInterval(idIntervalo.current);
      idIntervalo.current = null;
    }
    setCorriendo(false);
  }

  function iniciar() {
    if (idIntervalo.current !== null) return;

    const base = decimas;
    const inicio = Date.now();
    
    idIntervalo.current = setInterval(() => {
      setDecimas(base + Math.floor((Date.now() - inicio) / DECIMA_MS));
    }, TICK_MS);
    setCorriendo(true);
  }

  function vuelta() {
    setVueltas((anteriores) => [...anteriores, decimas]);
  }

  function reiniciar() {
    pararTemporizador();
    setDecimas(0);
    setVueltas([]);
  }

  return (
    <div>
      <p role="timer">{formatear(decimas)}</p>

      <button type="button" onClick={iniciar} disabled={corriendo}>
        Iniciar
      </button>
      <button type="button" onClick={pararTemporizador} disabled={!corriendo}>
        Parar
      </button>
      <button type="button" onClick={vuelta} disabled={!corriendo}>
        Vuelta
      </button>
      <button type="button" onClick={reiniciar}>
        Reiniciar
      </button>

      {vueltas.length > 0 && (
        <ol>
          {vueltas.map((v, i) => (
            <li key={i}>{formatear(v)}</li>
          ))}
        </ol>
      )}
    </div>
  );
}