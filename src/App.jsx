import { Routes, Route } from 'react-router-dom';
import Layout from './Layouts/Layout.jsx';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<h2>Inicio</h2>} />
      </Route>
    </Routes>
  );
}

export default App;