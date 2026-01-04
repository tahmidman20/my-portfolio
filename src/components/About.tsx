import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="py-20 section-padding">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-text mb-16">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl sm:text-2xl font-semibold text-text mb-4 sm:mb-6">My Programming Journey</h3>
              <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                My journey into programming began during my university years when I discovered the power 
                of creating digital solutions. What started as curiosity quickly evolved into a passion 
                for building web applications that solve real-world problems.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I specialize in the MERN stack (MongoDB, Express.js, React, Node.js) and love the 
                versatility it offers. From crafting intuitive user interfaces to building robust 
                backend systems, I enjoy every aspect of full-stack development.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold text-text mb-6">What I Enjoy</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I'm passionate about creating seamless user experiences and writing clean, maintainable code. 
                I particularly enjoy working on projects that challenge me to learn new technologies and 
                implement innovative solutions.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                projects, reading tech blogs, or enjoying a good book. I also love photography and traveling, 
                which helps me stay creative and inspired in my development work.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-secondary/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700">
              <h3 className="text-xl font-semibold text-text mb-4">My Development Philosophy</h3>
              <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
                I believe in writing code that is not only functional but also readable and maintainable. 
                Every project is an opportunity to learn something new and push the boundaries of what's possible. 
                I'm always excited to collaborate with fellow developers and contribute to meaningful projects 
                that make a positive impact.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About