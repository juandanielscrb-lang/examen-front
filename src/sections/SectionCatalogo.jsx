import { NavLink, Outlet } from 'react-router-dom';

function SectionCatalogo() {
  return (
    <section className="seccion" aria-label="Vitrina de productos">
      <header className="seccion__encabezado">
        <h1 className="seccion__titulo">Vitrina de productos</h1>
        <p className="seccion__descripcion">
          Explora y agrega productos a tu canasta.
        </p>
      </header>

      <nav className="pestanas" aria-label="Subpáginas de la vitrina">
        <NavLink to="/catalogo" end className="pestanas__item">
          Productos con fetch
        </NavLink>
        <NavLink to="/catalogo/axios" className="pestanas__item">
          Productos con Axios
        </NavLink>
      </nav>

      <div className="seccion__contenido">
        <Outlet />
      </div>
    </section>
  );
}

export default SectionCatalogo;