import { useLocation } from "react-router";
import "./Cuentas.css";

function Cuentas() {
  const location = useLocation();
  const usuario = location.state;

  // Simulación de datos
  const cuentas = [
    { numero: "123456789", tipo: "Ahorros", saldo: 2500000 },
    { numero: "987654321", tipo: "Corriente", saldo: 1200000 },
  ];

  return (
    <div className="cuentas-container">
      <h1>💳 Cuentas de {usuario}</h1>
      <ul>
        {cuentas.map((cuenta, index) => (
          <li key={index}>
            <p><b>Número:</b> {cuenta.numero}</p>
            <p><b>Tipo:</b> {cuenta.tipo}</p>
            <p><b>Saldo:</b> ${cuenta.saldo.toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cuentas;
