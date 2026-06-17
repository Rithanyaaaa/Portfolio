import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '../data'

const cardColors = ['neo-card-yellow', 'neo-card-blue', 'neo-card-pink']

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-[#f5f0e8] border-t-2 border-black">
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
          <h2 className="section-title"><span>Projects</span></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(({ title, description, tech, github, demo, image }, i) => (
              <motion.div key={title}
                className={`${cardColors[i % cardColors.length]} overflow-hidden hover:-translate-y-1 hover:-translate-x-1 transition-transform duration-150`}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="relative overflow-hidden h-44 border-b-2 border-black">
                  <img src={image} alt={title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <a href={github} className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center hover:bg-[#ffe44d] transition-colors" style={{ boxShadow: '2px 2px 0 #000' }}>
                      <FiGithub size={15} />
                    </a>
                    <a href={demo} className="w-9 h-9 bg-white border-2 border-black flex items-center justify-center hover:bg-[#ffe44d] transition-colors" style={{ boxShadow: '2px 2px 0 #000' }}>
                      <FiExternalLink size={15} />
                    </a>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-black uppercase font-mono text-lg mb-2">{title}</h3>
                  <p className="text-gray-800 text-sm mb-4 leading-relaxed">{description}</p>
                  <div className="flex flex-wrap gap-2">
                    {tech.map(t => (
                      <span key={t} className="text-xs border-2 border-black bg-white px-2 py-0.5 font-mono font-bold">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
