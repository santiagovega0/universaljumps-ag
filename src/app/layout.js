// Layout
// Este componente se encarga de mostrar el layout de la aplicación
// Se encarga de mostrar el sidebar de la aplicación
// Se encarga de mostrar el contenido de la aplicación
// Se encarga de mostrar el footer de la aplicación
// Se encarga de mostrar el header de la aplicación
// Se encarga de mostrar el menú de la aplicación
// Se encarga de mostrar el menú de ventas
// Se encarga de mostrar el menú de administración
// Se encarga de mostrar el menú de usuarios
// Se encarga de mostrar el menú de clientes
// Se encarga de mostrar el menú de objetivos
// Se encarga de mostrar el menú de comisiones

import '../app/globals.css'
import Sidebar from '@/components/Sidebar' // <--- Importar aquí

// ... (metadata igual) ...

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
      </head>
      <body className="flex h-screen overflow-hidden">
        
        <Sidebar /> {/* <--- Poner el sidebar aquí */}

        <div className="flex-1 overflow-auto relative flex flex-col bg-[#0f172a]">
           {children}
        </div>
      </body>
    </html>
  )
}