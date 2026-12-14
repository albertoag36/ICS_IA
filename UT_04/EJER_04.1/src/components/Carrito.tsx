import { useReducer } from "react";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

interface LineaCarrito {
  producto: Producto;
  cantidad: number;
}

type Accion =
  | { tipo: "anadir"; producto: Producto }
  | { tipo: "quitar"; idProducto: number }
  | { tipo: "cambiarCantidad"; idProducto: number; cantidad: number }
  | { tipo: "vaciar" };

const catalogo: Producto[] = [
  { id: 1, nombre: "Teclado mecánico", precio: 79.9 },
  { id: 2, nombre: "Ratón inalámbrico", precio: 29.5 },
  { id: 3, nombre: 'Monitor 27"', precio: 219.0 },
  { id: 4, nombre: "Auriculares Bluetooth", precio: 59.99 },
];

export function carritoReducer(
  estado: LineaCarrito[],
  accion: Accion,
): LineaCarrito[] {
  switch (accion.tipo) {
    case "anadir": {
      const existe = estado.some(
        (linea) => linea.producto.id === accion.producto.id,
      );
      if (existe) {
        return estado.map((linea) =>
          linea.producto.id === accion.producto.id
            ? { ...linea, cantidad: linea.cantidad + 1 }
            : linea,
        );
      }
      return [...estado, { producto: accion.producto, cantidad: 1 }];
    }
    case "cambiarCantidad":
      if (accion.cantidad < 1) {
        return estado.filter(
          (linea) => linea.producto.id !== accion.idProducto,
        );
      }
      return estado.map((linea) =>
        linea.producto.id === accion.idProducto
          ? { ...linea, cantidad: accion.cantidad }
          : linea,
      );
    case "quitar":
      return estado.filter((l) => l.producto.id !== accion.idProducto);
    case "vaciar":
      return [];
  }
}

const formatoEuro = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export function Carrito() {
  const [carrito, dispatch] = useReducer(carritoReducer, []);

  const total = carrito.reduce(
    (suma, linea) => suma + linea.producto.precio * linea.cantidad,
    0,
  );
  const unidades = carrito.reduce((suma, linea) => suma + linea.cantidad, 0);
  return (
    <div>
      <h2>Catálogo</h2>
      <ul>
        {catalogo.map((p) => (
          <li key={p.id}>
            {p.nombre} — {formatoEuro.format(p.precio)}{" "}
            <button onClick={() => dispatch({ tipo: "anadir", producto: p })}>
              Añadir
            </button>
          </li>
        ))}
      </ul>

      <h2>Carrito ({unidades})</h2>
      {carrito.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <ul>
          {carrito.map(({ producto, cantidad }) => (
            <li key={producto.id}>
              {producto.nombre} — {formatoEuro.format(producto.precio)} ×{" "}
              <input
                type="number"
                min={1}
                value={cantidad}
                onChange={(e) =>
                  dispatch({
                    tipo: "cambiarCantidad",
                    idProducto: producto.id,
                    cantidad: Number(e.target.value),
                  })
                }
              />{" "}
              = {formatoEuro.format(producto.precio * cantidad)}{" "}
              <button
                onClick={() =>
                  dispatch({ tipo: "quitar", idProducto: producto.id })
                }
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>
        <strong>Total: {formatoEuro.format(total)}</strong>
      </p>
      <button
        onClick={() => dispatch({ tipo: "vaciar" })}
        disabled={carrito.length === 0}
      >
        Vaciar carrito
      </button>
    </div>
  );
}
