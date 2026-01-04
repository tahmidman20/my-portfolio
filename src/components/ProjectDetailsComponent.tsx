import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiExternalLink, FiGithub, FiCheck, FiTarget, FiTrendingUp } from 'react-icons/fi'
import { Project } from '../data/projects'

interface ProjectDetailsProps {
  project: Project
}

const ProjectDetailsComponent = ({ project }: ProjectDetailsProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-primary/95 backdrop-blur-sm border-b border-gray-700">
        <div className="container-max section-padding">
          <div className="flex justify-between items-center h-16">
            <Link 
              to="/"
              className="flex items-center gap-2 text-text hover:text-accent transition-colors duration-300"
            >
              <FiArrowLeft />
              Back to Projects
            </Link>
            <h1 className="text-xl font-bold gradient-text">Project Details</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding py-12">
          <div className="container-max">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-text mb-6">
                    {project.title}
                  </h1>
                  <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mb-8">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-accent hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2"
                    >
                      <FiExternalLink />
                      View Live Project
                    </a>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-secondary hover:bg-gray-700 text-text px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 border border-gray-600"
                    >
                      <FiGithub />
                      View Source Code
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative"
                >
                  <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-accent to-purple-600 rounded-lg opacity-20 blur-xl"></div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Project Overview */}
        <section className="section-padding py-12 bg-secondary/30">
          <div className="container-max">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-text mb-8">Project Overview</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                  {project.longDescription}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="section-padding py-12">
          <div className="container-max">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-text mb-8 flex items-center gap-2">
                <FiCheck className="text-accent" />
                Key Features
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {project.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 bg-secondary/50 p-4 rounded-lg border border-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <FiCheck className="text-accent flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Challenges & Solutions */}
        <section className="section-padding py-12 bg-secondary/30">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-text mb-8 flex items-center gap-2">
                  <FiTarget className="text-accent" />
                  Challenges Faced
                </h2>
                <div className="space-y-4">
                  {project.challenges.map((challenge, index) => (
                    <motion.div
                      key={index}
                      className="bg-primary/50 p-4 rounded-lg border border-gray-700"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <p className="text-gray-300">{challenge}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-text mb-8 flex items-center gap-2">
                  <FiTrendingUp className="text-accent" />
                  Future Improvements
                </h2>
                <div className="space-y-4">
                  {project.futureImprovements.map((improvement, index) => (
                    <motion.div
                      key={index}
                      className="bg-primary/50 p-4 rounded-lg border border-gray-700"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <p className="text-gray-300">{improvement}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="section-padding py-12">
          <div className="container-max">
            <motion.div
              className="text-center bg-gradient-to-r from-accent/10 to-purple-600/10 rounded-lg p-12 border border-accent/20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-text mb-4">Interested in Similar Work?</h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                I'm always excited to work on challenging projects that push the boundaries of web development. 
                Let's discuss how we can bring your ideas to life.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/#contact"
                  className="bg-accent hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300"
                >
                  Get In Touch
                </Link>
                <Link
                  to="/#projects"
                  className="bg-secondary hover:bg-gray-700 text-text px-8 py-3 rounded-lg font-medium transition-all duration-300 border border-gray-600"
                >
                  View More Projects
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ProjectDetailsComponent