import { supabase } from "../../../auth/supabase.auth";

// Crear turno
export async function createTurno({ fecha, hora, nombre, apellido, telefono, email }) {
  // Sacamos el usuario actual de Supabase
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("No hay usuario logueado en Supabase");
  }

  const { data, error } = await supabase
    .from("turnos")
    .insert([
      {
        fecha,
        hora,
        nombre,
        apellido,
        telefono,
        email,
        user_id: user.id, // UUID válido para policies
      },
    ])
    .select();

  if (error) {
    console.error("Error al crear turno:", error.message);
    throw error;
  }

  return data;
}

// Obtener turnos SOLO del usuario logueado
export async function obtenerTurnosUsuario() {
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    console.error("Error al obtener usuario actual:", userError.message);
    return [];
  }

  const { data, error } = await supabase
    .from("turnos")
    .select("*")
    .eq("user_id", user.id) // filtramos por UUID
    .order("fecha", { ascending: true });

  if (error) {
    console.error("Error al obtener turnos del usuario:", error.message);
    return [];
  }
  return data;
}

// Verificar si un turno ya está ocupado
export async function turnoOcupado(fecha, hora) {
  const { data, error } = await supabase
    .from("turnos")
    .select("id")
    .eq("fecha", fecha)
    .eq("hora", hora)
    .maybeSingle();

  if (error) {
    console.error("Error al verificar turno ocupado:", error.message);
    return false;
  }
  return !!data;
}

// Obtener horas ocupadas para una fecha
export async function obtenerHorasOcupadas(fecha) {
  const { data, error } = await supabase
    .from("turnos")
    .select("hora")
    .eq("fecha", fecha);

  if (error) {
    console.error("Error al obtener horas ocupadas:", error.message);
    return [];
  }
  return data.map((t) => t.hora);
}

// Cancelar turno por id
export async function cancelarTurno(turnoId) {
  const { data, error } = await supabase
    .from("turnos")
    .delete()
    .eq("id", turnoId);

  if (error) console.error("Supabase error en cancelarTurno:", error.message);
  return { data, error };
}

// Listar TODOS los turnos (solo para admin)
export async function listarTurnos() {
  const { data, error } = await supabase
    .from("turnos")
    .select("*")
    .order("fecha", { ascending: true });
  if (error) throw error;
  return data;
}
