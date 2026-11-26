

import { useNavigate } from 'react-router-dom';
import heroImg from '../assets/hero.png';

function Inicio() {
  const navigate = useNavigate();

  return (
    <section className="inicio" aria-labelledby="titulo-inicio">
      <div className="inicio__hero">
        <div className="inicio__contenido">
          <span className="inicio__etiqueta">Mercado de barrio · Popayán</span>
          <h1 id="titulo-inicio" className="inicio__titulo">
            Bienvenido a MercaCauca
          </h1>
          <p className="inicio__descripcion">
            Explora productos de nuestra vitrina, arma tu canasta paso a paso,
            ajusta cantidades y revisa el total de tu pedido en línea.
          </p>

          <div className="inicio__acciones">
            <button
              type="button"
              className="inicio__btn inicio__btn--primario"
              onClick={() => navigate('/catalogo')}
            >
              Ir a Vitrina
            </button>

            <button
              type="button"
              className="inicio__btn inicio__btn--secundario"
              onClick={() => navigate('/compras')}
            >
              Ir a Mi canasta
            </button>
          </div>
        </div>

        <div className="inicio__media">
          <img
            src={heroImg}
            alt="Portada de MercaCauca con productos variados"
            className="inicio__imagen"
          />
        </div>
      </div>

      <div className="inicio__tarjetas">
        <article className="inicio__tarjeta">
          <img
            src={heroImg}
            alt="Vitrina de productos en MercaCauca"
            className="inicio__tarjeta-img"
          />
          <h2 className="inicio__tarjeta-titulo">Vitrina de productos</h2>
          <p className="inicio__tarjeta-texto">
            Consulta el catálogo desde FakeStoreAPI y DummyJSON, filtra por
            nombre o categoría y agrega lo que necesites.
          </p>
          <button
            type="button"
            className="inicio__btn inicio__btn--primario"
            onClick={() => navigate('/catalogo')}
          >
            Explorar Vitrina
          </button>
        </article>

        <article className="inicio__tarjeta">
          <img
            src={heroImg}
            alt="Canasta y resumen de pedido en MercaCauca"
            className="inicio__tarjeta-img"
          />
          <h2 className="inicio__tarjeta-titulo">Canasta y pedido</h2>
          <p className="inicio__tarjeta-texto">
            Revisa las unidades agregadas, modifica cantidades, calcula el
            subtotal, el envío y el total antes de confirmar.
          </p>
          <button
            type="button"
            className="inicio__btn inicio__btn--acento"
            onClick={() => navigate('/compras')}
          >
            Ver Mi canasta
          </button>
        </article>
      </div>
    </section>
  );
}

export default Inicio;