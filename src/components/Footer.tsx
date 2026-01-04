import { FiGithub, FiLinkedin, FiTwitter, FiHeart } from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/tahmidman20', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/tahmid-ahmed-syl', label: 'LinkedIn' },
    { icon: FiTwitter, href: 'https://x.com/tahmidahmed94', label: 'Twitter' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-primary/80 backdrop-blur-sm border-t border-gray-700">
      <div className="container-max section-padding py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold gradient-text mb-4">Tahmid Ahmed</h3>
            <p className="text-gray-300 mb-4 leading-relaxed text-sm sm:text-base">
              MERN Stack Developer passionate about creating modern, scalable web applications 
              that solve real-world problems.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent transition-colors duration-300 p-2 rounded-full hover:bg-secondary"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold text-text mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-accent transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold text-text mb-4">Get In Touch</h4>
            <div className="space-y-2 text-gray-300">
              <p>
                <a 
                  href="mailto:tahmid7282@gmail.com"
                  className="hover:text-accent transition-colors duration-300"
                >
                  tahmid7282@gmail.com
                </a>
              </p>
              <p>
                <a 
                  href="tel:+8801937508287"
                  className="hover:text-accent transition-colors duration-300"
                >
                  +880 1937-508287
                </a>
              </p>
              <p>Sylhet, Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs sm:text-sm mb-2 md:mb-0 text-center md:text-left">
            © {currentYear} Tahmid Ahmed. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs sm:text-sm flex items-center gap-1 text-center md:text-right">
            Made with <FiHeart className="text-red-500" size={16} /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer