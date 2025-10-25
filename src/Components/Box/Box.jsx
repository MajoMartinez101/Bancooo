import { useNavigate } from "react-router";
import { useState } from "react";
import "./Box.css"; 

function Box() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");

  const validarUsuario = () => {
    if (nombre === "Maria" && password === "1234") {
      navigate("/menu", { state: nombre });
    } else {
      alert("❌ Credenciales incorrectas. Inténtalo nuevamente.");
    }
  };

  return (
    <div className="login-container">
      <h1 className="titulo">Ingrese sus datos aquí 👉</h1>

      <div className="formulario">
        <input
          className="campo"
          type="text"
          placeholder="Ingrese su nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          className="campo"
          type="password"
          placeholder="Ingrese su contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="boton" onClick={validarUsuario}>
          Iniciar sesión
        </button>
      </div>
    </div>
  );
}

export default Box;
