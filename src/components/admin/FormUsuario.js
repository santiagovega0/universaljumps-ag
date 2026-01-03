// Formulario de usuario
// Este componente se encarga de mostrar el formulario de usuario y manejar los datos del usuario
// Se encarga de mostrar los roles disponibles y manejar los datos del usuario
// Se encarga de guardar los datos del usuario en la base de datos
// Se encarga de cancelar el formulario de usuario
// Se encarga de mostrar los errores de validación
// Se encarga de mostrar los mensajes de éxito
// Se encarga de mostrar los mensajes de error
// Se encarga de mostrar los mensajes de validación
// Se encarga de mostrar los mensajes de éxito
// Se encarga de mostrar los mensajes de error
import { useState } from 'react'

export default function FormUsuario({ roles, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState({ nombre: '', email: '', rol: '' })

  const manejarSubmit = (e) => {
    e.preventDefault()
    if (!datos.rol) return alert("Selecciona un rol")
    alGuardar(datos)
  }

  return (
    <div className="bg-[#1e293b] p-6 rounded-lg border border-white/10 mb-8 max-w-2xl shadow-xl">
      <h2 className="text-lg font-bold mb-4 text-white">Nuevo Usuario</h2>
      <form onSubmit={manejarSubmit} className="grid gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Nombre Completo</label>
            <input 
              type="text" 
              className="w-full bg-[#334155] border border-slate-600 rounded p-2 text-white outline-none focus:border-[#38bdf8]"
              value={datos.nombre}
              onChange={e => setDatos({...datos, nombre: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Correo (Login Google)</label>
            <input 
              type="email" 
              className="w-full bg-[#334155] border border-slate-600 rounded p-2 text-white outline-none focus:border-[#38bdf8]"
              value={datos.email}
              onChange={e => setDatos({...datos, email: e.target.value})}
              required
            />
          </div>
        </div>
        
        <div>
          <label className="block text-xs text-slate-400 mb-1">Rol</label>
          <select 
            className="w-full bg-[#334155] border border-slate-600 rounded p-2 text-white outline-none focus:border-[#38bdf8]"
            value={datos.rol}
            onChange={e => setDatos({...datos, rol: e.target.value})}
            required
          >
            <option value="">-- Seleccionar Rol --</option>
            {roles.length === 0 && <option disabled>Cargando roles...</option>}
            {roles.map(rol => (
              <option key={rol.codRol} value={rol.codRol}>
                {rol.nombreRol}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3 mt-2">
          <button type="button" onClick={alCancelar} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition">
            Cancelar
          </button>
          <button type="submit" className="bg-green-600 text-white font-bold py-2 px-6 rounded hover:bg-green-500 transition">
            Guardar
          </button>
        </div>
      </form>
    </div>
  )
}