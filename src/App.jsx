import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './Layouts/Layout.jsx';
import Inicio from './pages/Inicio.jsx';
import ProductosFetch from './pages/ProductosFetch.jsx';
import ProductosAxios from './pages/ProductosAxios.jsx';
import Carrito from './pages/Carrito.jsx';
import Resumen from './pages/Resumen.jsx';
import Noencontrado from './pages/Noencontrado.jsx';
import SectionCatalogo from './sections/SectionCatalogo.jsx';
import SectionCompras from './sections/SectionCompras.jsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />

          <Route path="catalogo" element={<SectionCatalogo />}>
            <Route index element={<ProductosFetch />} />
            <Route path="axios" element={<ProductosAxios />} />
          </Route>

          <Route path="compras" element={<SectionCompras />}>
            <Route index element={<Carrito />} />
            <Route path="resumen" element={<Resumen />} />
          </Route>

          <Route path="*" element={<Noencontrado />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;