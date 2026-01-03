// Servicios de usuarios
// Este archivo se encarga de manejar los servicios de usuarios
// Se encarga de obtener los roles disponibles
// Se encarga de obtener los usuarios con sus roles
// Se encarga de crear un usuario nuevo
// Se encarga de cambiar el estado (Activar/Desactivar) de un usuario

import { supabase } from '../../lib/supabase' // O usa '../lib/supabase' si así lo tenías configurado

// 1. Obtener lista de roles
export const obtenerRoles = async () => {
  const { data, error } = await supabase
    .from('rol') // Minúscula para que PostgreSQL lo encuentre
    .select('*')
    .order('codRol', { ascending: true }) // Asegúrate de que la columna se llame así en Supabase
  
  if (error) {
    console.error("Error obteniendo roles:", error)
    throw error
  }
  return data
}

// 2. Obtener usuarios con sus roles
export const obtenerUsuarios = async () => {
  const { data, error } = await supabase
    .from('usuario') // Minúscula
    .select(`
      *,
      rol ( nombreRol )
    `)
    .order('codUsuario', { ascending: true })

  if (error) {
    console.error("Error obteniendo usuarios:", error)
    throw error
  }
  return data
}

// 3. Crear un usuario nuevo
export const crearUsuario = async (usuario) => {
  const { error } = await supabase
    .from('usuario') // Minúscula
    .insert([{
      nombreUsuario: usuario.nombre,
      correoUsuario: usuario.email,
      codRol: parseInt(usuario.rol),
      activo: true
    }])

  if (error) throw error
  return true
}

// 4. Cambiar estado (Activar/Desactivar)
export const cambiarEstadoUsuario = async (id, estadoActual) => {
  const { error } = await supabase
    .from('usuario') // Minúscula
    .update({ activo: !estadoActual })
    .eq('codUsuario', id)

  if (error) throw error
  return true
}