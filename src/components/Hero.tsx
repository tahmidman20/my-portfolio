import { FiGithub, FiLinkedin, FiTwitter, FiDownload } from 'react-icons/fi'
import { motion } from 'framer-motion'

const Hero = () => {
  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/tahmidman20', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/tahmid-ahmed-syl', label: 'LinkedIn' },
    { icon: FiTwitter, href: 'https://x.com/tahmidahmed94', label: 'Twitter' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding pt-20">
      <div className="container-max">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-text mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Hi, I'm{' '}
              <span className="gradient-text">Tahmid Ahmed</span>
            </motion.h1>
            
            <motion.h2 
              className="text-xl md:text-2xl text-gray-300 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              MERN Stack Developer
            </motion.h2>
            
            <motion.p 
              className="text-base sm:text-lg text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Passionate about creating modern, scalable web applications using React, Node.js, 
              MongoDB, and Express.js. I love turning ideas into reality through clean, efficient code.
            </motion.p>

            {/* Resume Button */}
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <button className="bg-accent hover:bg-blue-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 mx-auto lg:mx-0 card-hover text-sm sm:text-base">
                <FiDownload />
                Download Resume
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="flex justify-center lg:justify-start space-x-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent transition-colors duration-300 p-2 rounded-full hover:bg-secondary"
                  aria-label={social.label}
                >
                  <social.icon size={24} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
            className="flex-1 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-accent shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-3xl hover:border-blue-400 mx-auto">
                <img
                  src="https://i.ibb.co.com/ymqFHR1G/Picsart-26-01-01-19-22-08-151.jpg"
                  alt="Tahmid Ahmed"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-accent to-purple-600 rounded-full opacity-20 blur-xl transition-opacity duration-300 hover:opacity-30"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero