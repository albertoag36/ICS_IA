import { useEffect, useState } from "react";

type RelojProps = {
  zonaHoraria?: string;
};

export function Reloj({ zonaHoraria }: RelojProps) {
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <p>España</p>
      <time dateTime={ahora.toISOString()}>
        {ahora.toLocaleTimeString("es-ES", { timeZone: zonaHoraria })}
      </time>
      <p>Estados Unidos</p>
      <time dateTime={ahora.toISOString()}>
        {ahora.toLocaleTimeString("en-US", { timeZone: zonaHoraria })}
      </time>
    </div>
  );
}
