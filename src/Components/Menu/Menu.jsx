import { useLocation, useNavigate } from "react-router";
import "./Menu.css";

function Menu() {
  const location = useLocation();
  const usuario = location.state;
  const navigate = useNavigate();

  const opciones = [
    { id: 1, nombre: "Cuentas y saldos", ruta: "/cuentas" },
    { id: 2, nombre: "Transferencias", ruta: "/transferencias" },
    { id: 3, nombre: "Préstamos", ruta: "/prestamos" },
    { id: 4, nombre: "Reportes", ruta: "/reportes" },
  ];

  const irA = (ruta) => {
    navigate(ruta, { state: usuario });
  };

  return (
    <div className="menu-container">
      <h1 className="titulo">
        Hola {usuario}, bienvenida a tu Banco Virtual 🏦
      </h1>
      <ul className="lista">
        {opciones.map((op) => (
          <li
            key={op.id}
            className="opcion"
            onClick={() => irA(op.ruta)}
          >
            {op.nombre}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Menu;
