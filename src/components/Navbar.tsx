import { useState, useEffect } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const glassNav = {
    background: scrolled ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.5)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255,255,255,0.6)',
    boxShadow: scrolled
      ? '0 4px 24px rgba(99,102,241,0.08), inset 0 -1px 0 rgba(255,255,255,0.5)'
      : 'none',
  }

  return (
    <nav className="fixed w-full z-50 transition-all duration-300" style={glassNav}>
      <div className="container-max section-padding">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#home" className="text-xl font-bold"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Tahmid Ahmed
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-slate-600 hover:text-blue-600 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={{ ':hover': { background: 'rgba(255,255,255,0.6)' } }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.6)'
                  ;(e.currentTarget as HTMLElement).style.backdropFilter = 'blur(8px)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent'
                  ;(e.currentTarget as HTMLElement).style.backdropFilter = 'none'
                }}
              >
                {item.name}
              </a>
            ))}
            {/* Resume glass button */}
            <a
              href="https://drive.google.com/file/d/1ywaFYW_VhcDrLla-AeulkLu9Ksll1GZz/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 px-5 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
              }}
            >
              Resume
            </a>
          </div>

          {/* Mobile button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-slate-600 transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.6)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.8)',
            }}
          >
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="md:hidden py-3 rounded-2xl mb-3"
            style={{
              background: 'rgba(255,255,255,0.7)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.8)',
              boxShadow: '0 8px 32px rgba(99,102,241,0.1)',
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-slate-600 hover:text-blue-600 px-5 py-3 text-sm font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-4 pt-2 pb-1">
              <a
                href="https://drive.google.com/file/d/1ywaFYW_VhcDrLla-AeulkLu9Ksll1GZz/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  boxShadow: '0 4px 16px rgba(99,102,241,0.3)',
                }}
                onClick={() => setIsOpen(false)}
              >
                Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
