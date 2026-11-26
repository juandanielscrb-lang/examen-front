import { NavLink, Outlet } from 'react-router-dom';

import banner from '../assets/hero.png';

function SectionCatalogo() {
  return (
    <section className="seccion" aria-label="Vitrina de productos">
      {/* Imagen de portada de la sección Vitrina */}
      <img
        src={banner}
        alt="Portada de la vitrina de MercaCauca"
        className="seccion__banner"
      />

      {/* Pestañas internas con NavLink ("end" evita que /catalogo quede activo en /catalogo/axios) */}
      <nav className="pestanas" aria-label="Subpáginas de la vitrina">
        <NavLink to="/catalogo" end className="pestanas__item">
          Productos con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
          Productos con Axios
        </NavLink>
      </nav>

      {/* Subpágina activa: ProductosFetch o ProductosAxios */}
      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;