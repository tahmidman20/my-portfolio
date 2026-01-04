import { motion } from 'framer-motion'
import { 
  FiCode, 
  FiServer, 
  FiTool
} from 'react-icons/fi'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: FiCode,
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript (ES6+)', level: 92 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'Redux', level: 82 },
        { name: 'Framer Motion', level: 75 },
      ]
    },
    {
      title: 'Backend',
      icon: FiServer,
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Express.js', level: 90 },
        { name: 'MongoDB', level: 85 },
        { name: 'RESTful APIs', level: 92 },
        { name: 'GraphQL', level: 75 },
        { name: 'JWT Authentication', level: 85 },
      ]
    },
    {
      title: 'Tools & Others',
      icon: FiTool,
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 88 },
        { name: 'Figma', level: 75 },
        { name: 'Netlify/Vercel', level: 85 },
        { name: 'Linux', level: 72 },
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="skills" className="py-20 section-padding bg-secondary/30">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-text mb-16">
            My <span className="gradient-text">Skills</span>
          </h2>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="bg-primary/50 backdrop-blur-sm rounded-lg p-4 sm:p-6 border border-gray-700 card-hover"
                variants={itemVariants}
              >
                <div className="flex items-center mb-6">
                  <category.icon className="text-accent mr-3" size={24} />
                  <h3 className="text-lg sm:text-xl font-semibold text-text">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300 text-sm">{skill.name}</span>
                        <span className="text-accent text-sm">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-accent to-purple-600 h-2 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Skills Summary */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-accent/10 to-purple-600/10 rounded-lg p-8 border border-accent/20">
              <h3 className="text-2xl font-semibold text-text mb-4">Always Learning</h3>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Technology evolves rapidly, and I'm committed to staying current with the latest trends 
                and best practices. Currently exploring advanced React patterns, microservices architecture, 
                and cloud deployment strategies.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills