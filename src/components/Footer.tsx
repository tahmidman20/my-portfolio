import { FiGithub, FiLinkedin, FiTwitter, FiHeart, FiMail, FiPhone } from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/tahmidman20', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/tahmid-ahmed-syl', label: 'LinkedIn' },
    { icon: FiTwitter, href: 'https://x.com/tahmidahmed94', label: 'Twitter' },
  ]

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer
      className="section-padding pt-14 pb-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
      }}
    >
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl -z-10"></div>

      <div className="container-max">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <h3
              className="text-xl font-bold mb-3"
              style={{
                background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Tahmid Ahmed
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              MERN Stack Developer passionate about building modern, scalable web applications
              that solve real-world problems.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-400 hover:text-white transition-all duration-200 hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, rgba(59,130,246,0.4), rgba(139,92,246,0.4))'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(139,92,246,0.4)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:tahmid7282@gmail.com"
                className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm transition-colors"
              >
                <FiMail size={14} /> tahmid7282@gmail.com
              </a>
              <a
                href="tel:+8801937508287"
                className="flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm transition-colors"
              >
                <FiPhone size={14} /> +880 1937-508287
              </a>
              <p className="text-slate-400 text-sm">📍 Sylhet, Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Bottom bar - glass */}
        <div
          className="rounded-2xl px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p className="text-slate-500 text-xs text-center sm:text-left">
            © {currentYear} Tahmid Ahmed. All rights reserved.
          </p>
          <p className="text-slate-500 text-xs flex items-center gap-1">
            Made with <FiHeart className="text-pink-400" size={12} /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
