'use client'
import { useState, useEffect } from 'react'
// CORRECCIÓN: Usamos rutas relativas (../../../) en lugar de @ para evitar errores
import { obtenerRoles, obtenerUsuarios, crearUsuario, cambiarEstadoUsuario } from '../../../services/usuarios'
import TablaUsuarios from '../../../components/admin/TablaUsuarios'
import FormUsuario from '../../../components/admin/FormUsuario'

export default function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [roles, setRoles] = useState([])
  const [cargando, setCargando] = useState(true)
  const [mostrarForm, setMostrarForm] = useState(false)

  // Carga inicial
  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      setCargando(true)
      const [rolesData, usuariosData] = await Promise.all([
        obtenerRoles(),
        obtenerUsuarios()
      ])
      setRoles(rolesData)
      setUsuarios(usuariosData)
    } catch (error) {
      alert("Error cargando datos: " + error.message)
    } finally {
      setCargando(false)
    }
  }

  const manejarGuardar = async (nuevoUsuario) => {
    try {
      await crearUsuario(nuevoUsuario)
      alert("Usuario creado correctamente")
      setMostrarForm(false)
      cargarDatos() 
    } catch (error) {
      alert("Error al guardar: " + error.message)
    }
  }

  const manejarEstado = async (id, estadoActual) => {
    try {
      await cambiarEstadoUsuario(id, estadoActual)
      cargarDatos() 
    } catch (error) {
      alert("Error al cambiar estado")
    }
  }

  return (
    <div className="p-8 min-h-screen text-white">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-[#38bdf8] uppercase tracking-wider">
          Gestión de Usuarios
        </h1>
        {!mostrarForm && (
          <button 
            onClick={() => setMostrarForm(true)}
            className="bg-[#38bdf8] text-[#0f172a] px-4 py-2 rounded font-bold hover:bg-[#7dd3fc] transition"
          >
            + Agregar Usuario
          </button>
        )}
      </div>

      {mostrarForm && (
        <FormUsuario 
          roles={roles} 
          alGuardar={manejarGuardar} 
          alCancelar={() => setMostrarForm(false)} 
        />
      )}

      <TablaUsuarios 
        usuarios={usuarios} 
        alCambiarEstado={manejarEstado} 
        cargando={cargando}
      />
    </div>
  )
}