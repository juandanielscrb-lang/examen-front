//Footer, pie de pagina

const anio = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <p>
        © {anio} MercaCauca SENA 2026 · hecho por Daniel Escobar 
      </p>
      <p className="footer__apis">
        Datos de prueba:{' '}
        <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">
          FakeStoreAPI
        </a>{' '}
        y{' '}
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
          DummyJSON
        </a>
      </p>
    </footer>
  );
}

export default Footer;
