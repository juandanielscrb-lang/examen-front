function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__contenedor">
        <p className="footer__autor">
          © {anio} MercaCauca · Juan Daniel Solarte Escobar · Ficha 3223898
        </p>

        <nav className="footer__apis" aria-label="APIs utilizadas">
          <span>APIs:</span>
          <a
            className="footer__enlace"
            href="https://fakestoreapi.com/products"
            target="_blank"
            rel="noreferrer"
          >
            FakeStoreAPI
          </a>
          <a
            className="footer__enlace"
            href="https://dummyjson.com/products"
            target="_blank"
            rel="noreferrer"
          >
            DummyJSON
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;