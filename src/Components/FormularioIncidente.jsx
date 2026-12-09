import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const FormularioIncidente = ({ salaSeleccionada, onLimpiarSeleccion }) => {
  const [reportadoPor, setReportadoPor] = useState("");
  const [numeroEquipo, setNumeroEquipo] = useState("");
  const [prioridad, setPrioridad] = useState("media");
  const [descripcionFalla, setDescripcionFalla] = useState("");
  const [enviando, setEnviando] = useState(false);

  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (!salaSeleccionada) {
      alert("Por favor, selecciona primero una sala de la lista.");
      return;
    }

    setEnviando(true);
    try {
      await addDoc(collection(db, "reportes_fallas"), {
        sala: salaSeleccionada.nombreSala,
        numeroEquipo: numeroEquipo.trim(),
        prioridad: prioridad,
        descripcionFalla: descripcionFalla.trim(),
        reportadoPor: reportadoPor.trim(),
      });

      alert(`¡Ticket de falla registrado para ${salaSeleccionada.nombreSala}!`);
      setReportadoPor("");
      setNumeroEquipo("");
      setPrioridad("media");
      setDescripcionFalla("");
      onLimpiarSeleccion();
    } catch (error) {
      console.error("Error al guardar el reporte:", error);
      alert("Ocurrió un error al guardar el reporte de falla.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="panel">
      <h2>Reportar Daño de Equipo</h2>

      {salaSeleccionada ? (
        <div className="seleccion-activa">
          <p><strong>Sala seleccionada:</strong> {salaSeleccionada.nombreSala}</p>
          <p><strong>Ubicación:</strong> {salaSeleccionada.bloque}</p>
        </div>
      ) : (
        <p className="aviso">Selecciona una sala de cómputo para habilitar el reporte.</p>
      )}

      <form onSubmit={manejarEnvio} className="formulario">
        <label>
          Reportado por (Estudiante o Docente):
          <input
            type="text"
            placeholder="Ej. Juan"
            value={reportadoPor}
            onChange={(e) => setReportadoPor(e.target.value)}
            disabled={!salaSeleccionada || enviando}
            required
          />
        </label>

        <label>
          Número o código del equipo:
          <input
            type="text"
            placeholder="Ej. PC-12"
            value={numeroEquipo}
            onChange={(e) => setNumeroEquipo(e.target.value)}
            disabled={!salaSeleccionada || enviando}
            required
          />
        </label>

        <label>
          Prioridad del incidente:
          <select
            value={prioridad}
            onChange={(e) => setPrioridad(e.target.value)}
            disabled={!salaSeleccionada || enviando}
          >
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
        </label>

        <label>
          Breve descripción del daño:
          <textarea
            rows="3"
            placeholder="Ej. No prende"
            value={descripcionFalla}
            onChange={(e) => setDescripcionFalla(e.target.value)}
            disabled={!salaSeleccionada || enviando}
            required
          />
        </label>

        <button type="submit" disabled={!salaSeleccionada || enviando}>
          {enviando ? "Registrando ticket..." : "Guardar reporte de falla"}
        </button>
      </form>
    </section>
  );
};

export default FormularioIncidente;