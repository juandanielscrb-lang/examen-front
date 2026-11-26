import { useNavigate } from 'react-router-dom';

import useCarritoStore from '../store/useCarritoStore.js';

function Carrito() {
  const navigate = useNavigate();

  // Selectores individuales del store global de Zustand
  const productos = useCarritoStore((state) => state.productos);
  const sumarCantidad = useCarritoStore((state) => state.sumarCantidad);
  const restarCantidad = useCarritoStore((state) => state.restarCantidad);
  const eliminarProducto = useCarritoStore((state) => state.eliminarProducto);

  // Estado vacío: mensaje claro + botón para ir a la vitrina
  if (productos.length === 0) {
    return (
      <div className="estado estado--vacio">
        <p>Tu canasta está vacía 🧺</p>
        <button
          type="button"
          className="btn btn--primario"
          onClick={() => navigate('/catalogo')}
        >
          Ir a Vitrina
        </button>
      </div>
    );
  }

  return (
    <ul className="carrito">
      {productos.map((producto) => (
        <li key={producto.id} className="carrito__item">
          <img
            src={producto.imagen}
            alt={producto.titulo}
            className="carrito__imagen"
          />

          <div className="carrito__info">
            <h3>{producto.titulo}</h3>
            <p>${Number(producto.precio).toFixed(2)} c/u</p>
          </div>

          {/* Controles para sumar o restar unidades */}
          <div className="contador">
            <button
              type="button"
              className="contador__btn"
              onClick={() => restarCantidad(producto.id)}
              aria-label="Restar una unidad"
            >
              −
            </button>
            <span className="contador__valor">{producto.cantidad}</span>
            <button
              type="button"
              className="contador__btn"
              onClick={() => sumarCantidad(producto.id)}
              aria-label="Sumar una unidad"
            >
              +
            </button>
          </div>

          {/* Subtotal por producto: precio unitario × cantidad */}
          <p className="carrito__subtotal">
            ${(Number(producto.precio) * producto.cantidad).toFixed(2)}
          </p>

          <button
            type="button"
            className="btn btn--peligro"
            onClick={() => eliminarProducto(producto.id)}
          >
            🗑 Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Carrito;