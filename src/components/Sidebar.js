// Sidebar
// Este componente se encarga de mostrar el sidebar de la aplicación
// Se encarga de mostrar el logo de la aplicación
// Se encarga de mostrar el menú de la aplicación
// Se encarga de mostrar el menú de ventas
// Se encarga de mostrar el menú de administración
// Se encarga de mostrar el menú de usuarios
// Se encarga de mostrar el menú de clientes
// Se encarga de mostrar el menú de objetivos
// Se encarga de mostrar el menú de comisiones

'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'

export default function Sidebar() {
  const [adminOpen, setAdminOpen] = useState(false)
  const [ventasOpen, setVentasOpen] = useState(true)
  
  const [vendedores, setVendedores] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVendedores = async () => {
      try {
        // AHORA: Consultamos la tabla 'Usuario' y unimos con 'Rol'
        const { data, error } = await supabase
          .from('Usuario') 
          .select(`
            codUsuario, 
            nombreUsuario,
            Rol!inner ( nombreRol )
          `)
          .eq('activo', true)
          // Filtramos donde la tabla Rol relacionada tenga el nombre 'VENDEDOR'
          .eq('Rol.nombreRol', 'VENDEDOR') 
        
        if (error) throw error
        setVendedores(data || [])
      } catch (error) {
        console.error('Error cargando vendedores:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVendedores()
  }, [])

  return (
    <aside className="w-[260px] min-w-[260px] bg-[#1e293b] border-r border-white/10 flex flex-col overflow-y-auto h-full z-50 transition-all p-5">
      {/* LOGO */}
      <div className="mb-10 text-center cursor-pointer">
        <img 
          src="https://i.postimg.cc/mDrtkkwV/logo-UJ.png" 
          alt="Universal Jumps" 
          className="max-w-[140px] mx-auto block"
        />
      </div>

      {/* MENU INICIO */}
      <Link href="/" className="flex items-center gap-3 p-3 mb-1 rounded-md text-slate-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer text-sm">
        <span className="material-symbols-outlined text-[18px]">home</span>
        Inicio
      </Link>

      {/* GRUPO ADMINISTRACIÓN */}
      <div className="mt-5">
        <div 
          onClick={() => setAdminOpen(!adminOpen)}
          className="flex justify-between items-center text-[11px] font-bold text-slate-500 mb-2 px-3 py-2 cursor-pointer hover:bg-white/5 hover:text-slate-300 rounded uppercase tracking-wider transition-colors"
        >
          ADMINISTRACIÓN
          <span className={`material-symbols-outlined text-[16px] transition-transform ${adminOpen ? 'rotate-180' : ''}`}>expand_more</span>
        </div>
        
        <div className={`overflow-hidden transition-all ${adminOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-80'}`}>
          <MenuItem href="/admin/caja" icon="account_balance_wallet" text="Balance de Caja" />
          <MenuItem href="/admin/consolidado" icon="analytics" text="Consolidado Global" />
          <MenuItem href="/admin/usuarios" icon="groups" text="Gestionar Usuarios" />
        </div>
      </div>

      {/* GRUPO VENTAS */}
      <div className="mt-5">
        <div 
          onClick={() => setVentasOpen(!ventasOpen)}
          className="flex justify-between items-center text-[11px] font-bold text-slate-500 mb-2 px-3 py-2 cursor-pointer hover:bg-white/5 hover:text-slate-300 rounded uppercase tracking-wider transition-colors"
        >
          VENTAS
          <span className={`material-symbols-outlined text-[16px] transition-transform ${ventasOpen ? 'rotate-180' : ''}`}>expand_more</span>
        </div>

        <div className={`overflow-hidden transition-all ${ventasOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-80'}`}>
          <div className="text-[10px] text-[#38bdf8] font-bold ml-4 mt-4 mb-1 uppercase tracking-widest opacity-70">GENERAL</div>
          
          <MenuItem href="/ventas/consolidado" icon="leaderboard" text="Consolidado" />
          <MenuItem href="/ventas/comisiones" icon="trending_up" text="Comisiones (%)" />
          <MenuItem href="/ventas/objetivos" icon="track_changes" text="Objetivos" />
          <MenuItem href="/clientes" icon="contacts" text="Clientes" />

          <div className="text-[10px] text-[#38bdf8] font-bold ml-4 mt-4 mb-1 uppercase tracking-widest opacity-70">VENDEDORES</div>
          
          {loading ? (
            <div className="text-slate-500 text-xs ml-4">Cargando...</div>
          ) : vendedores.length === 0 ? (
            <div className="text-slate-500 text-xs ml-4">No hay vendedores</div>
          ) : (
            vendedores.map((vendedor) => (
              <MenuItem 
                // AHORA USAMOS codUsuario en lugar de id
                key={vendedor.codUsuario} 
                href={`/ventas/${vendedor.codUsuario}`} 
                icon="person" 
                // AHORA USAMOS nombreUsuario
                text={vendedor.nombreUsuario} 
              />
            ))
          )}

        </div>
      </div>
    </aside>
  )
}

function MenuItem({ href, icon, text }) {
  return (
    <Link href={href} className="flex items-center gap-3 p-2.5 mb-1 rounded-md text-slate-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer text-sm">
      <span className="material-symbols-outlined text-[18px] opacity-90">{icon}</span>
      {text}
    </Link>
  )
}