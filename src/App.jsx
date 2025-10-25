import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom"; 

// Componentes principales
import Box from "./Components/Box/Box"; 
import Menu from "./Components/Menu/Menu"; 
import Cuentas from "./Components/Cuentas/Cuentas";
import Transferencias from "./Components/Transferencias/Transferencias";
import Prestamos from "./Components/Prestamos/Prestamos";
import Reportes from "./Components/Reportes/Reportes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Página de inicio: login */}
        <Route path="/" element={<Box />} />

        {/* Página principal del usuario */}
        <Route path="/menu" element={<Menu />} />

        {/* Páginas del sistema */}
        <Route path="/cuentas" element={<Cuentas />} />
        <Route path="/transferencias" element={<Transferencias />} />
        <Route path="/prestamos" element={<Prestamos />} />
        <Route path="/reportes" element={<Reportes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


