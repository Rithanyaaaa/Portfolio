import { motion } from 'framer-motion'
import { skills } from '../data'
import { FiCode, FiDatabase, FiTool, FiAward, FiLayout, FiServer } from 'react-icons/fi'

const categoryIcons = {
  'Programming Languages': <FiCode size={20} />,
  'Frontend Development': <FiLayout size={20} />,
  'Backend Development': <FiServer size={20} />,
  'Databases': <FiDatabase size={20} />,
  'Tools & Technologies': <FiTool size={20} />,
  'Problem Solving': <FiAward size={20} />,
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-[#f5f0e8] border-t-2 border-black">
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
          <h2 className="section-title"><span>Skills</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, { color, items }], ci) => (
              <motion.div
                key={category}
                className="bg-white border-2 border-black p-6 hover:-translate-y-1 hover:-translate-x-1 transition-transform duration-150"
                style={{ boxShadow: `5px 5px 0 ${color}` }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.08 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 border-2 border-black flex items-center justify-center flex-shrink-0"
                    style={{ background: color }}>
                    {categoryIcons[category]}
                  </div>
                  <h3 className="font-mono font-black uppercase text-sm leading-tight">{category}</h3>
                </div>

                {/* Pill Tags */}
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <motion.span
                      key={skill}
                      className="text-xs font-bold border-2 border-black px-3 py-1.5 cursor-default hover:scale-105 transition-transform duration-150 font-mono"
                      style={{ background: color }}
                      whileHover={{ y: -2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
