// Tabla de usuarios
// Este componente se encarga de mostrar la tabla de usuarios y manejar los datos del usuario
// Se encarga de mostrar los usuarios con sus roles y estado
// Se encarga de cambiar el estado (Activar/Desactivar) de un usuario
// Se encarga de mostrar los botones de acción para cada usuario

export default function TablaUsuarios({ usuarios, alCambiarEstado, cargando }) {
    if (cargando) return <div className="p-8 text-center text-slate-500">Cargando usuarios...</div>
    if (usuarios.length === 0) return <div className="p-8 text-center text-slate-500">No hay usuarios registrados.</div>
  
    return (
      <div className="bg-[#1e293b] rounded-lg border border-white/10 overflow-hidden shadow-lg">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#0f172a] text-slate-400 uppercase text-xs">
            <tr>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4">Nombre</th>
              <th className="px-6 py-4">Correo</th>
              <th className="px-6 py-4">Rol</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {usuarios.map((u) => (
              <tr key={u.codUsuario} className="hover:bg-white/5 transition">
                <td className="px-6 py-4 text-slate-500">#{u.codUsuario}</td>
                <td className="px-6 py-4 font-medium text-white">{u.nombreUsuario}</td>
                <td className="px-6 py-4 text-slate-400">{u.correoUsuario}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {u.Rol?.nombreRol}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {u.activo ? (
                    <span className="text-green-400 font-bold text-xs">● Activo</span>
                  ) : (
                    <span className="text-red-400 font-bold text-xs">● Inactivo</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <button 
                    onClick={() => alCambiarEstado(u.codUsuario, u.activo)}
                    className={`text-xs px-3 py-1 rounded border transition font-medium
                      ${u.activo 
                        ? 'border-red-500/30 text-red-400 hover:bg-red-500/10' 
                        : 'border-green-500/30 text-green-400 hover:bg-green-500/10'}`}
                  >
                    {u.activo ? 'Desactivar' : 'Activar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }