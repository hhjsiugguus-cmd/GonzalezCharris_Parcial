import { useState } from "react";
import SelectorSala from "./Components/SelectorSala";
import FormularioIncidente from "./Components/FormularioIncidente";
import "./App.css";

const App = () => {
  const [salaSeleccionada, setSalaSeleccionada] = useState(null);

  return (
    <main className="contenedor">
      <header className="encabezado">
        <h1>Sistema de Reporte de Fallas - Salas de Sistemas</h1>
      </header>

      <div className="layout-principal">
        <SelectorSala
          onSeleccionarSala={(sala) => setSalaSeleccionada(sala)}
        />

        <FormularioIncidente
          salaSeleccionada={salaSeleccionada}
          onLimpiarSeleccion={() => setSalaSeleccionada(null)}
        />
      </div>
    </main>
  );
};

export default App;