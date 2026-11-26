import { useNavigate } from 'react-router-dom';

function Noencontrado() {
  const navigate = useNavigate();

  return (
    <div className="estado estado--vacio" role="alert">
      <h2>404 · Página no encontrada</h2>
      <p>La ruta que intentaste abrir no existe en MercaCauca.</p>

      <div className="no-encontrado__acciones">
        {/* navigate(-1) regresa a la página anterior del historial */}
        <button
          type="button"
          className="btn btn--secundario"
          onClick={() => navigate(-1)}
        >
          ← Volver
        </button>

        <button
          type="button"
          className="btn btn--primario"
          onClick={() => navigate('/')}
        >
          Ir al inicio
        </button>
      </div>
    </div>
  );
}

export default Noencontrado;