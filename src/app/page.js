'use client'
import Link from 'next/link'

export default function Dashboard() {
  return (
    <div className="p-8 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-8 text-[#38bdf8] uppercase tracking-widest">
        Panel Principal
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* TARJETA: Gestión de Usuarios */}
        <Link href="/admin/usuarios" className="block group">
          <div className="bg-[#1e293b] p-6 rounded-xl border border-white/10 hover:border-[#38bdf8] transition-all hover:translate-y-[-2px] shadow-lg cursor-pointer h-full">
            <div className="flex items-center gap-4 mb-4">
              {/* Icono simulado con texto si no cargan los iconos */}
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-[#38bdf8] font-bold text-xl">
                U
              </div>
              <div>
                <h3 className="font-bold text-lg text-white group-hover:text-[#38bdf8] transition-colors">Usuarios</h3>
                <p className="text-slate-400 text-xs">Administrar vendedores</p>
              </div>
            </div>
          </div>
        </Link>

        {/* TARJETA: Próximamente Ventas */}
        <div className="bg-[#1e293b] p-6 rounded-xl border border-white/5 opacity-50 cursor-not-allowed">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center text-slate-400 font-bold text-xl">
              V
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-300">Ventas</h3>
              <p className="text-slate-500 text-xs">Próximamente</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}