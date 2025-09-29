import { useState, useEffect } from "react";
import { createTurno, cancelarTurno, obtenerTurnosUsuario } from "../services/TurnoService";
import { useUserStorage } from "../../../stores/useUserStorage";

function TurnoForm() {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    fecha: "",
    hora: "",
  });

  const [mensaje, setMensaje] = useState("");
  const [turnos, setTurnos] = useState([]);
  const [horasDisponibles] = useState([
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "15:00",
    "16:00",
    "17:00",
  ]);

  const user = useUserStorage((state) => state.user);
  const hoy = new Date().toISOString().split("T")[0];

  // 🔄 Obtener turnos del usuario al montar
  useEffect(() => {
    if (user?.email) {
      obtenerTurnosUsuario(user.email).then(setTurnos);
    }
  }, [user]);

  const manejarInput = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const manejarCambioFecha = (e) => {
    setFormData({ ...formData, fecha: e.target.value });
  };

  const pedirTurno = async (e) => {
    e.preventDefault();

    if (!formData.fecha || !formData.hora) {
      setMensaje("⚠️ Seleccioná fecha y hora");
      return;
    }

    try {
      await createTurno(formData);
      setMensaje("✅ Turno guardado correctamente");

      // Recargar turnos
      const nuevosTurnos = await obtenerTurnosUsuario(user.email);
      setTurnos(nuevosTurnos);

      // Reset form
      setFormData({
        nombre: "",
        apellido: "",
        email: "",
        telefono: "",
        fecha: "",
        hora: "",
      });
    } catch (error) {
      console.error(error);
      setMensaje("❌ Error al guardar el turno");
    }
  };

  const manejarCancelar = async (turnoId) => {
    setMensaje("");
    try {
      const { error } = await cancelarTurno(turnoId);
      if (error) {
        console.error("Error al cancelar turno:", error.message);
        setMensaje("❌ Error al cancelar el turno.");
        return;
      }
      const nuevosTurnos = await obtenerTurnosUsuario(user.email);
      setTurnos(nuevosTurnos);
      setMensaje("✅ Turno cancelado correctamente.");
    } catch (e) {
      console.error("Error inesperado al cancelar turno:", e);
      setMensaje("❌ Error inesperado al cancelar turno.");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Reservar turno</h2>

      <form onSubmit={pedirTurno} className="space-y-4">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={formData.nombre}
          onChange={manejarInput}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="apellido"
          placeholder="Apellido"
          value={formData.apellido}
          onChange={manejarInput}
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={manejarInput}
          className="w-full border p-2 rounded"
        />
        <input
          type="tel"
          name="telefono"
          placeholder="Teléfono"
          value={formData.telefono}
          onChange={manejarInput}
          className="w-full border p-2 rounded"
        />

        <input
          type="date"
          name="fecha"
          value={formData.fecha}
          onChange={manejarCambioFecha}
          min={hoy}
          className="w-full border p-2 rounded"
        />

        <select
          name="hora"
          value={formData.hora}
          onChange={manejarInput}
          className="w-full border p-2 rounded"
        >
          <option value="">Seleccioná una hora</option>
          {horasDisponibles.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Confirmar turno
        </button>
      </form>

      {mensaje && <p className="mt-4 text-red-600">{mensaje}</p>}

      <hr className="my-6" />
      <h3 className="text-lg font-semibold mb-2">Mis turnos</h3>

      {turnos.length === 0 ? (
        <p>No tenés turnos reservados.</p>
      ) : (
        <ul className="space-y-2">
          {turnos.map((turno) => (
            <li
              key={turno.id}
              className="border p-2 rounded flex justify-between items-center"
            >
              <div>
                <strong>{turno.fecha}</strong> - {turno.hora} hs
                <br />
                {turno.nombre} {turno.apellido} - {turno.telefono}
              </div>
              <button
                onClick={() => manejarCancelar(turno.id)}
                className="text-red-600 hover:underline"
              >
                Cancelar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TurnoForm;
