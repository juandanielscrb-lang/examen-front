import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/hero.png';
import useCarritoStore from '../store/useCarritoStore.js';

function SectionCompras() {
  // Cantidad de productos distintos en la canasta global
  const distintos = useCarritoStore((state) => state.productos.length);

  return (
    <section className="seccion" aria-label="Sección Mis compras">
      <img
        src={banner}
        alt="Portada de la sección Mis compras de MercaCauca"
        className="seccion__banner"
      />

      <nav className="pestanas" aria-label="Subpáginas de compras">
        <NavLink to="/compras" end className="pestanas__item">
          Mi canasta ({distintos})
        </NavLink>
        <NavLink to="/compras/resumen" className="pestanas__item">
          Mi pedido
        </NavLink>
      </nav>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCompras;