
import { useState, useEffect } from 'react';
import axios from 'axios';

import apiDummy from '../api/apiDummy.js';
import useCarritoStore from '../store/useCarritoStore.js';

const CATEGORIAS = [
  { valor: 'todas', texto: 'Todas (límite 24)' },
  { valor: 'groceries', texto: 'Mercado / Groceries' },
  { valor: 'beauty', texto: 'Belleza' },
  { valor: 'smartphones', texto: 'Celulares' },
  { valor: 'laptops', texto: 'Portátiles' },
  { valor: 'home-decoration', texto: 'Hogar' },
];

function ProductosAxios() {
  // ---------- ESTADOS LOCALES ----------
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [categoria, setCategoria] = useState('todas');

  // ---------- ESTADO GLOBAL (Zustand) ----------
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  // ---------- EFECTO: consulta al montar y cada vez que cambia "categoria" ----------
  useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);
        setError(null);

        const endpoint =
          categoria === 'todas'
            ? '/products?limit=24'
            : `/products/category/${categoria}`;

        const respuesta = await apiDummy.get(endpoint, {
          signal: controlador.signal,
        });

        const normalizados = respuesta.data.products.map((p) => ({
          id: `dj-${p.id}`,
          titulo: p.title,
          precio: p.price,
          imagen: p.thumbnail,
          categoria: p.category,
        }));

        setProductos(normalizados);
      } catch (err) {
        if (!axios.isCancel(err) && err.code !== 'ERR_CANCELED') {
          setError('No se pudieron cargar los productos. ' + err.message);
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    };

    cargarProductos();

    return () => controlador.abort();
  }, [categoria]);

  return (
    <section className="catalogo-axios" aria-label="Catálogo con Axios">
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          DummyJSON <span className="etiqueta etiqueta--axios">Axios</span>
        </h2>

        <select
          className="buscador"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          aria-label="Filtrar por categoría"
        >
          {CATEGORIAS.map((c) => (
            <option key={c.valor} value={c.valor}>
              {c.texto}
            </option>
          ))}
        </select>
      </div>

      {cargando ? (
        <div className="estado estado--cargando" role="status" aria-live="polite">
          <span className="spinner" aria-hidden="true" />
          Cargando productos con Axios...
        </div>
      ) : error ? (
        <div className="estado estado--error" role="alert">
          ⚠️ {error}
        </div>
      ) : productos.length === 0 ? (
        <div className="estado estado--vacio">
          No hay productos disponibles para esta categoría.
        </div>
      ) : (
        <div className="grilla">
          {productos.map((producto) => (
            <article key={producto.id} className="tarjeta">
              <div className="tarjeta__imagen">
                <img src={producto.imagen} alt={producto.titulo} loading="lazy" />
              </div>
              <span className="tarjeta__categoria">{producto.categoria}</span>
              <h3 className="tarjeta__titulo">{producto.titulo}</h3>
              <p className="tarjeta__precio">${Number(producto.precio).toFixed(2)}</p>
              <button
                type="button"
                className="btn btn--primario"
                onClick={() => agregarProducto(producto)}
              >
                Agregar a la canasta
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductosAxios;