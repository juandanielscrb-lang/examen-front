
import { useState, useEffect } from 'react';

import useCarritoStore from '../store/useCarritoStore.js';

const URL_FAKESTORE = 'https://fakestoreapi.com/products';

function ProductosFetch() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');

  // ---------- ESTADO GLOBAL (Zustand) ----------
  const agregarProducto = useCarritoStore((state) => state.agregarProducto);

  // ---------- EFECTO: PETICIÓN A LA API ----------
  useEffect(() => {
    const controlador = new AbortController();

    const cargarProductos = async () => {
      try {
        setCargando(true);
        setError(null);

        const respuesta = await fetch(URL_FAKESTORE, {
          signal: controlador.signal,
        });

        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        // Normaliza con prefijo "fs-" para evitar choques de id con DummyJSON
        const normalizados = datos.map((p) => ({
          id: `fs-${p.id}`,
          titulo: p.title,
          precio: p.price,
          imagen: p.image,
          categoria: p.category,
        }));

        setProductos(normalizados);
      } catch (err) {
        if (err.name !== 'AbortError') {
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
  }, []);

  // ---------- FILTRO DEL BUSCADOR ----------
  const productosFiltrados = productos.filter((p) =>
    p.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  // ---------- RENDER CONDICIONAL ----------
  if (cargando) {
    return (
      <div className="estado estado--cargando" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        Cargando productos con fetch...
      </div>
    );
  }

  if (error) {
    return (
      <div className="estado estado--error" role="alert">
        ⚠️ {error}
      </div>
    );
  }

  return (
    <section className="catalogo-fetch" aria-label="Catálogo con fetch">
      <div className="catalogo__barra">
        <h2 className="catalogo__titulo">
          FakeStoreAPI <span className="etiqueta">fetch</span>
        </h2>

        {/* Input controlado: filtra por nombre en tiempo real */}
        <input
          type="search"
          className="buscador"
          placeholder="Buscar producto por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          aria-label="Buscar producto por nombre"
        />
      </div>

      {productosFiltrados.length === 0 ? (
        <p className="estado estado--vacio">
          No hay productos que coincidan con &ldquo;{busqueda}&rdquo;.
        </p>
      ) : (
        <div className="grilla">
          {productosFiltrados.map((producto) => (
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

export default ProductosFetch;