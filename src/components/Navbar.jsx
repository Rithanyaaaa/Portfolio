import { useState, useEffect } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navLinks } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-200 ${scrolled ? 'bg-[#f5f0e8] border-b-2 border-black' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#hero" className="font-mono font-bold text-xl uppercase tracking-tight border-2 border-black bg-[#ffe44d] px-3 py-1" style={{ boxShadow: '3px 3px 0 #000' }}>
          Rithanya K
        </a>
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="font-bold uppercase text-sm px-4 py-2 border-2 border-transparent hover:border-black hover:bg-[#ffe44d] transition-all duration-150">
              {l}
            </a>
          ))}
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden border-2 border-black p-2 bg-white" style={{ boxShadow: '2px 2px 0 #000' }}>
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#f5f0e8] border-t-2 border-black px-4 py-4 flex flex-col gap-1">
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="font-bold uppercase text-sm px-4 py-3 border-2 border-black bg-white hover:bg-[#ffe44d] transition-colors"
              onClick={() => setOpen(false)}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
