import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'

const points = [
  'Worked on full-stack web development projects using the MERN stack',
  'Gained hands-on experience with MongoDB, Express.js, React, and Node.js',
  'Developed responsive web interfaces and backend REST APIs',
  'Collaborated on real-world development tasks in a professional environment',
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-[#f5f0e8] border-t-2 border-black">
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
          <h2 className="section-title"><span>Experience</span></h2>
          <div className="max-w-3xl mx-auto flex flex-col gap-6">

            {/* Internship */}
            <div className="neo-card p-8">
              <div className="flex flex-wrap items-start gap-4 mb-6">
                <div className="bg-[#ffe44d] border-2 border-black px-4 py-2 font-mono font-black text-sm uppercase" style={{ boxShadow: '3px 3px 0 #000' }}>
                  Internship
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase font-mono">MERN Stack Intern</h3>
                  <p className="font-bold text-gray-800">Rampex Company</p>
                </div>
              </div>
              <ul className="flex flex-col gap-3">
                {points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-800">
                    <FiCheckCircle className="mt-0.5 flex-shrink-0 text-black" size={18} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="neo-card p-8">
              <div className="flex flex-wrap items-start gap-4 mb-6">
                <div className="bg-[#ffe44d] border-2 border-black px-4 py-2 font-mono font-black text-sm uppercase" style={{ boxShadow: '3px 3px 0 #000' }}>
                  Internship
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase font-mono">MODERN FULLSTACK Intern</h3>
                  <p className="font-bold text-gray-800">Digri Company</p>
                </div>
              </div>
              <ul className="flex flex-col gap-3">
                {[
                  'Worked on Static and Dynamic Websites using React and Tailwind CSS',
                  'Gained hands-on experience with MongoDB, Express.js, React, Node.js and Next.js',
                  'Developed responsive web interfaces and backend REST APIs and learned to connect MongoDB',
                  'Collaborated on real-world development tasks in a professional environment',
                ].map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-800">
                    <FiCheckCircle className="mt-0.5 flex-shrink-0 text-black" size={18} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

      
          </div>
        </motion.div>
      </div>
    </section>
  )
}
