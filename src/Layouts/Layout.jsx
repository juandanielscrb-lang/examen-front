
import { Outlet } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function Layout() {
  return (
    <div className="layout">
      <Header />
      <Navbar />

      <main className="layout__principal">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default Layout;