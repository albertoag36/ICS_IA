---- A1 · Predice y comprueba  ----

1. Antes de ejecutar nada, escribe en papel qué saldrá por la consola y qué mostrará el <h3> tras pulsar una vez Sumar 3, partiendo de 0.

Por consola mostrará 'Consola: 0' pero en el h3 mostrará 1

2. Partiendo de 0, pulsa Duplicar una vez y otra vez más. ¿Qué valor muestra tras cada clic? Predice los dos antes de probar.

Primer valor da 2 y el segundo 6

----  B2 · ¿Necesito un efecto?  ----
Parte 1. Cada fragmento usa un efecto que sobra. Explica por qué y reescríbelo sin él.

# // Fragmento 1
# function Resumen({ nombre, apellidos }: PropsResumen) {
#   const [nombreCompleto, setNombreCompleto] = useState("");

#   useEffect(() => {
#     setNombreCompleto(`${nombre} ${apellidos}`);
#   }, [nombre, apellidos]);

#   return <p>{nombreCompleto}</p>;
# }

No necesita ningún estado porque el nombreCompleto es un valor que viene de las props del componente

# // Fragmento 2
# function Formulario() {
#   const [nombre, setNombre] = useState("");
#   const [enviado, setEnviado] = useState(false);

#   useEffect(() => {
#     if (enviado) {
#       guardarEnServidor({ nombre });
#     }
#   }, [enviado]);

#   function manejarEnvio(e: FormEvent<HTMLFormElement>) {
#     e.preventDefault();
#     setEnviado(true);
#   }

#   return (
#     <form onSubmit={manejarEnvio}>
#       <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
#     </form>
#   );
# }

Aquí sobra el useEffect porque guardarEnServidor se debería hacer responsable el evento del botón

# // Fragmento 3: el comentario debe vaciarse al cambiar de alumno
# function FichaAlumno({ idAlumno }: PropsFicha) {
#   const [comentario, setComentario] = useState("");

#   useEffect(() => {
#     setComentario("");
#   }, [idAlumno]);

#   return (
#     <textarea
#       value={comentario}
#       onChange={(e) => setComentario(e.target.value)}
#     />
#   );
# }

Sobra el effect pero a la hora de llamar el componente, tienes que pasarle key={idAlumno}