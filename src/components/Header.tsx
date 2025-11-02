
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur shadow-soft">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-brand"></div>
          <span className="font-semibold text-lg">Mi Sitio Responsivo</span>
        </div>

        {/* Menú desktop */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#inicio" className="hover:text-brand">Inicio</a>
          <a href="#servicios" className="hover:text-brand">Servicios</a>
          <a href="#contacto" className="hover:text-brand">Contacto</a>
        </nav>

        {/* Botón hamburguesa - visible en móvil */}
        <button
          aria-label="Abrir menú"
          className="md:hidden inline-flex flex-col justify-between h-6 w-7"
          onClick={() => setOpen(v => !v)}
        >
          <span className={`h-[3px] w-full bg-brand rounded transition-transform ${open ? 'rotate-45 translate-y-[6px]' : ''}`}></span>
          <span className={`h-[3px] w-full bg-brand rounded transition-opacity ${open ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`h-[3px] w-full bg-brand rounded transition-transform ${open ? '-rotate-45 -translate-y-[6px]' : ''}`}></span>
        </button>
      </div>

      {/* Menú móvil colapsable */}
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-2">
            <a href="#inicio" className="py-2 hover:text-brand" onClick={() => setOpen(false)}>Inicio</a>
            <a href="#servicios" className="py-2 hover:text-brand" onClick={() => setOpen(false)}>Servicios</a>
            <a href="#contacto" className="py-2 hover:text-brand" onClick={() => setOpen(false)}>Contacto</a>
          </div>
        </nav>
      )}
    </header>
  )
}
