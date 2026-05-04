import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'
import { projectsData } from '../data/projects'

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 section-padding relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 50%, #ecfdf5 100%)'
      }}
    >
      {/* Background blobs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-blue-200/35 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-violet-200/35 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-emerald-100/25 rounded-full blur-3xl -z-10"></div>

      <div className="container-max">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">My Work</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of projects I've built with passion and purpose.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              className="rounded-3xl overflow-hidden group relative"
              style={{
                background: 'rgba(255,255,255,0.5)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1.5px solid rgba(255,255,255,0.85)',
                boxShadow: '0 8px 40px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(0,0,0,0.02)',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                boxShadow: '0 32px 64px rgba(99,102,241,0.22), inset 0 1px 0 rgba(255,255,255,1)',
                background: 'rgba(255,255,255,0.68)',
                transition: { duration: 0.3 }
              }}
            >
              {/* Gradient top border accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 z-10"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), rgba(139,92,246,0.5), transparent)',
                }}
              ></div>

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  style={{ transition: 'transform 0.5s ease' }}
                />
                {/* Glass overlay on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{
                    background: 'linear-gradient(to top, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.1) 60%, transparent 100%)',
                  }}
                ></div>

                {/* Hover action buttons */}
                <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center rounded-xl text-white transition-all duration-200 hover:scale-110"
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.45)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                    }}
                    aria-label="Live site"
                  >
                    <FiExternalLink size={15} />
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 flex items-center justify-center rounded-xl text-white transition-all duration-200 hover:scale-110"
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.45)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.5)',
                    }}
                    aria-label="GitHub"
                  >
                    <FiGithub size={15} />
                  </a>
                </div>

                {/* Featured badge */}
                {project.featured && (
                  <span
                    className="absolute top-4 left-4 text-white text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: 'rgba(99,102,241,0.65)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.35)',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4)',
                    }}
                  >
                    ✦ Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-lg font-bold text-slate-800 mb-2">{project.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech tags - glass pills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: 'rgba(99,102,241,0.08)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        border: '1px solid rgba(99,102,241,0.18)',
                        color: '#4f46e5',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: 'rgba(148,163,184,0.12)',
                        border: '1px solid rgba(148,163,184,0.2)',
                        color: '#94a3b8',
                      }}
                    >
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Divider */}
                <div
                  className="h-px mb-4"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.2), transparent)',
                  }}
                ></div>

                {/* View Details link */}
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-flex items-center gap-2 font-semibold text-sm px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(99,102,241,0.2)',
                    color: '#4f46e5',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
                  }}
                >
                  View Details
                  <FiArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="https://github.com/tahmidman20"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.55)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1.5px solid rgba(255,255,255,0.85)',
              boxShadow: '0 4px 16px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,1)',
              color: '#475569',
            }}
            whileHover={{
              scale: 1.04,
              background: 'rgba(255,255,255,0.75)',
              boxShadow: '0 8px 28px rgba(99,102,241,0.2)',
              color: '#4f46e5',
            }}
          >
            <FiGithub /> View More on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
