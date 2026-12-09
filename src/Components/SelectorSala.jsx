import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

const SelectorSala = ({ onSeleccionarSala }) => {
  const [salas, setSalas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerSalas = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "salas_computo"));
        const listaSalas = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSalas(listaSalas);
      } catch (error) {
        console.error("Error al consultar las salas:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerSalas();
  }, []);

  return (
    <section className="panel">
      <h2>Salas de Cómputo Disponibles</h2>

      {cargando ? (
        <p>Cargando salas...</p>
      ) : salas.length === 0 ? (
        <p>No hay salas registradas en Firestore.</p>
      ) : (
        <div className="grid-salas">
          {salas.map((sala) => (
            <div key={sala.id} className="card-sala">
              <h3>{sala.nombreSala}</h3>
              <p><strong>Bloque:</strong> {sala.bloque}</p>
              <p><strong>Equipos activos:</strong> {sala.equiposActivos}</p>
              <button
                type="button"
                onClick={() => onSeleccionarSala(sala)}
              >
                Seleccionar sala
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default SelectorSala;