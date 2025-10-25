import { useState } from "react";
import "./Prestamos.css";

function Prestamos() {
  const [monto, setMonto] = useState("");
  const [plazo, setPlazo] = useState("");
  const [solicitud, setSolicitud] = useState(null);

  const solicitarPrestamo = () => {
    if (!monto || !plazo) {
      alert("Por favor completa todos los campos");
      return;
    }

    const nuevaSolicitud = {
      monto,
      plazo,
      estado: "Pendiente",
      fecha: new Date().toLocaleDateString(),
    };
    setSolicitud(nuevaSolicitud);
    alert("Solicitud de préstamo enviada ✅");
  };

  return (
    <div className="prestamos-container">
      <h1>🏦 Solicitud de Préstamos</h1>
      <input
        type="number"
        placeholder="Monto solicitado"
        onChange={(e) => setMonto(e.target.value)}
      />
      <input
        type="text"
        placeholder="Plazo (ej: 12 meses)"
        onChange={(e) => setPlazo(e.target.value)}
      />
      <button onClick={solicitarPrestamo}>Solicitar</button>

      {solicitud && (
        <div className="resultado">
          <h3>Resumen de tu solicitud</h3>
          <p>Monto: ${solicitud.monto}</p>
          <p>Plazo: {solicitud.plazo}</p>
          <p>Estado: {solicitud.estado}</p>
          <p>Fecha: {solicitud.fecha}</p>
        </div>
      )}
    </div>
  );
}

export default Prestamos;
