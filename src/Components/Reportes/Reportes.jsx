import "./Reportes.css";

function Reportes() {
  // Simulación de datos de reportes
  const reportes = {
    ingresos: 15000000,
    egresos: 8200000,
    deudas: 4000000,
  };

  return (
    <div className="reportes-container">
      <h1>📊 Reportes Financieros</h1>
      <ul>
        <li><b>Histórico de ingresos:</b> ${reportes.ingresos.toLocaleString()}</li>
        <li><b>Histórico de egresos:</b> ${reportes.egresos.toLocaleString()}</li>
        <li><b>Deudas pendientes:</b> ${reportes.deudas.toLocaleString()}</li>
      </ul>
    </div>
  );
}

export default Reportes;
