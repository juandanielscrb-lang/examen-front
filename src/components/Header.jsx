
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useCarritoStore from '../store/useCarritoStore';

function Header() {
  const navigate = useNavigate();

  //Selector de Zustand que calcula el total de unidades en la canasta
  const totalUnidades = useCarritoStore((state) =>
    state.items.reduce((acumulado, producto) => acumulado + producto.cantidad, 0)
  );

  //Actualizaa el título de la pestaña del navegador cuando cambia la canasta
  useEffect(() => {
    if (totalUnidades > 0) {
      document.title = `(${totalUnidades}) Evidencia final`;
    } else {
      document.title = 'Evidencia final';
    }
  }, [totalUnidades]);

  const irACanasta = () => {
    navigate('/compras');
  };

  return (
    <header className="header">
      <div className="header__contenedor">
        <div className="header__marca">
          <span className="header__logo" aria-hidden="true">
            MC
          </span>
          <span className="header__nombre">MercaCauca</span>
        </div>

        <button
          type="button"
          className="header__canasta-btn"
          onClick={irACanasta}
          aria-label={`Ir a mi canasta, ${totalUnidades} unidades`}
        >
          <span>Canasta</span>
          <span className="header__contador">{totalUnidades}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;