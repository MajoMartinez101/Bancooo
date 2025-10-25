import { useState } from "react";
import "./Transferencias.css";

function Transferencias() {
  const [cuentaDestino, setCuentaDestino] = useState("");
  const [monto, setMonto] = useState("");

  const realizarTransferencia = () => {
    if (!cuentaDestino || !monto) {
      alert("Por favor completa todos los campos");
      return;
    }
    alert(`Transferencia de $${monto} enviada a la cuenta ${cuentaDestino}`);
  };

  return (
    <div className="transferencias-container">
      <h1>💰 Transferencias</h1>
      <input
        type="text"
        placeholder="Cuenta destino"
        onChange={(e) => setCuentaDestino(e.target.value)}
      />
      <input
        type="number"
        placeholder="Monto"
        onChange={(e) => setMonto(e.target.value)}
      />
      <button onClick={realizarTransferencia}>Enviar</button>
    </div>
  );
}

export default Transferencias;
