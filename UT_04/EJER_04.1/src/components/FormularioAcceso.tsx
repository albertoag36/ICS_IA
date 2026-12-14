import { useEffect, useRef, useState, type FormEvent } from "react";

type DatosAcceso = { correo: string; contrasena: string };

type PropsFormularioAcceso = {
  onEntrar?: (datos: DatosAcceso) => void;
};

const LONGITUD_MINIMA_CONTRASENA = 8;

export default function FormularioAcceso({ onEntrar }: PropsFormularioAcceso) {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [intentado, setIntentado] = useState(false);

  const campoCorreo = useRef<HTMLInputElement>(null);
  const campoContrasena = useRef<HTMLInputElement>(null);

  useEffect(() => {
    campoCorreo.current?.focus();
  }, []);

  const correoValido = correo.includes("@");
  const contrasenaValida = contrasena.length >= LONGITUD_MINIMA_CONTRASENA;

  const errorCorreo = intentado && !correoValido ? "El correo debe contener @." : "";
  const errorContrasena =
    intentado && !contrasenaValida
      ? `La contraseña debe tener al menos ${LONGITUD_MINIMA_CONTRASENA} caracteres.`
      : "";

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setIntentado(true);

    if (!correoValido) {
      campoCorreo.current?.focus();
      return;
    }
    if (!contrasenaValida) {
      campoContrasena.current?.focus();
      return;
    }
    onEntrar?.({ correo, contrasena });
  }

  function vaciar() {
    setCorreo("");
    setContrasena("");
    setIntentado(false);
    campoCorreo.current?.focus();
  }

  return (
    <form onSubmit={manejarEnvio} noValidate>
      <div>
        <label htmlFor="correo">Correo</label>
        <input
          id="correo"
          ref={campoCorreo}
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          aria-invalid={errorCorreo !== ""}
          aria-describedby={errorCorreo ? "error-correo" : undefined}
        />
        {errorCorreo && (
          <p id="error-correo" role="alert">
            {errorCorreo}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contrasena">Contraseña</label>
        <input
          id="contrasena"
          ref={campoContrasena}
          type="password"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          aria-invalid={errorContrasena !== ""}
          aria-describedby={errorContrasena ? "error-contrasena" : undefined}
        />
        {errorContrasena && (
          <p id="error-contrasena" role="alert">
            {errorContrasena}
          </p>
        )}
      </div>

      <button type="submit">Entrar</button>
      <button type="button" onClick={vaciar}>
        Vaciar
      </button>
    </form>
  );
}