import { useEffect, useState } from "react";
import { listarTurnos, obtenerTurnosUsuario } from "../../turno/services/TurnoService";

function AdminTurnos({ isAdmin }) {
  const [turnos, setTurnos] = useState([]);

  useEffect(() => {
    const fetchTurnos = async () => {
      try {
        const data = isAdmin ? await listarTurnos() : await obtenerTurnosUsuario();
        setTurnos(data);
      } catch (error) {
        console.error("Error al traer turnos:", error);
      }
    };
    fetchTurnos();
  }, [isAdmin]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Turnos</h2>
      <ul>
        {turnos.length > 0 ? (
          turnos.map((t) => (
            <li key={t.id}>
              📅 {t.fecha} - 🕒 {t.hora} - 👤 {t.nombre} {t.apellido}
            </li>
          ))
        ) : (
          <li>No hay turnos disponibles</li>
        )}
      </ul>
    </div>
  );
}

export default AdminTurnos;
