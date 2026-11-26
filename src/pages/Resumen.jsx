// ============================================================
// Resumen.jsx — RESUMEN DE LA COMPRA (RF-10 y RF-11)
// Ruta: /compras/resumen (hija de SectionCompras)
//
// - Calcula totales a partir del estado global (Zustand).
// - useState local para el mensaje de "compra finalizada".
// - useEffect para ocultar ese mensaje después de 4 segundos
//   (temporizador con función de limpieza).
// ============================================================
import { useState, useEffect } from 'react';

import { useCarritoStore } from '../store/useCarritoStore.js';

const COSTO_ENVIO = 5;

function Resumen() {
  const productos = useCarritoStore((state) => state.productos);
  const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito);

  const [mensaje, setMensaje] = useState('');

  // ---------- CÁLCULOS (derivados del estado) ----------
  const unidades = productos.reduce((acc, p) => acc + p.cantidad, 0);
  const subtotal = productos.reduce((acc, p) => acc + Number(p.precio) * p.cantidad, 0);
  const envio = productos.length > 0 ? COSTO_ENVIO : 0;
  const total = subtotal + envio;

  // ---------- EFECTO: borrar el mensaje a los 4 s ----------
  useEffect(() => {
    if (!mensaje) return;

    const temporizador = setTimeout(() => setMensaje(''), 4000);

    // Limpieza: si el componente se desmonta antes, cancela el temporizador
    return () => clearTimeout(temporizador);
  }, [mensaje]);

  const finalizarCompra = () => {
    setMensaje(`¡Gracias por tu compra de $${total.toFixed(2)} en MercaCauca! 🎉`);
    vaciarCarrito();
  };

  return (
    <div className="resumen">
      <h2>Resumen de mi pedido</h2>

      <dl className="resumen__tabla">
        <dt>Productos distintos</dt>
        <dd>{productos.length}</dd>

        <dt>Unidades</dt>
        <dd>{unidades}</dd>

        <dt>Subtotal</dt>
        <dd>${subtotal.toFixed(2)}</dd>

        <dt>Envío</dt>
        <dd>${envio.toFixed(2)}</dd>

        <dt className="resumen__total">Total</dt>
        <dd className="resumen__total">${total.toFixed(2)}</dd>
      </dl>

      <div className="resumen__acciones">
        <button
          type="button"
          className="btn btn--primario"
          onClick={finalizarCompra}
          disabled={productos.length === 0}
        >
          Finalizar compra
        </button>
        <button
          type="button"
          className="btn btn--peligro"
          onClick={vaciarCarrito}
          disabled={productos.length === 0}
        >
          Vaciar canasta
        </button>
      </div>

      {mensaje && (
        <p className="estado estado--exito" role="status" aria-live="polite">
          {mensaje}
        </p>
      )}
    </div>
  );
}

export default Resumen;