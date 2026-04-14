'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface SidebarCtx {
  open: boolean
  toggle: () => void
  close: () => void
}

const SidebarContext = createContext<SidebarCtx>({
  open: false,
  toggle: () => {},
  close: () => {},
})

export function useSidebar() {
  return useContext(SidebarContext)
}

export function HamburgerButton() {
  const { toggle } = useSidebar()
  return (
    <button
      onClick={toggle}
      className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600 mr-3 shrink-0"
      aria-label="Abrir menu"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  )
}

export default function AppShell({
  sidebar,
  children,
}: {
  sidebar: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <SidebarContext.Provider
      value={{ open, toggle: () => setOpen((o) => !o), close: () => setOpen(false) }}
    >
      <div className="flex min-h-screen bg-gray-50">
        {/* Overlay mobile */}
        {open && (
          <div
            className="fixed inset-0 bg-black/40 z-20 lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}

        {/* Painel da sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-30 lg:static lg:z-auto transition-transform duration-200 ease-in-out ${
            open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {sidebar}
        </div>

        {/* Conteúdo principal */}
        <div className="flex-1 min-w-0 flex flex-col">
          {children}
        </div>
      </div>
    </SidebarContext.Provider>
  )
}
