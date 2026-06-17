import { motion } from 'framer-motion'
import { FiCode, FiAward, FiBookOpen, FiBriefcase } from 'react-icons/fi'

const cards = [
  { icon: <FiBookOpen size={22} />, title: 'Education', desc: 'B.E. Computer & Communication Engineering at Sri Eshwar College Of Engineering', bg: 'neo-card-yellow' },
  { icon: <FiBriefcase size={22} />, title: 'Internship', desc: 'MERN Stack Intern, MODERN FULLSTACK Intern', bg: 'neo-card-pink' },
  { icon: <FiCode size={22} />, title: 'Focus', desc: 'Full-Stack Web Development', bg: 'neo-card-blue' },
  { icon: <FiAward size={22} />, title: 'Problem Solving', desc: '100+ Problems on LeetCode, CodeChef & SkillRack', bg: 'neo-card-green' },
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#f5f0e8] border-t-2 border-black">
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
          <h2 className="section-title"><span>About Me</span></h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-gray-900 text-lg leading-relaxed mb-4 border-l-4 border-black pl-4">
                I'm a passionate <strong>Computer and Communication Engineering</strong> student with a strong drive to become a Full-Stack Developer.
                I completed a <strong>MERN Stack Internship at Rampex Company</strong>,and <strong> MODERN FULLSTACK Internship at Digri Company</strong>, gaining hands-on experience building real-world web applications.
              </p>
              <p className="text-gray-900 text-lg leading-relaxed mb-6">
                I'm dedicated to learning modern web technologies, solving complex problems, and building projects that make a difference.
              </p>
              <div className="neo-card p-5 bg-white border-2 border-black" style={{ boxShadow: '4px 4px 0 #000' }}>
                <p className="font-mono font-bold text-sm uppercase mb-2 text-black\">Career Objective</p>
                <p className="italic text-gray-900 leading-relaxed">
                  "To secure a challenging role as a Full-Stack Developer where I can apply my technical skills, contribute to innovative projects, and continue growing as a software professional."
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {cards.map(({ icon, title, desc, bg }) => (
                <div key={title} className={`${bg} p-5 flex flex-col gap-3 hover:-translate-y-1 hover:-translate-x-1 transition-transform duration-150`}>
                  <div className="w-9 h-9 border-2 border-black bg-white flex items-center justify-center">{icon}</div>
                  <h3 className="font-black uppercase font-mono text-sm">{title}</h3>
                  <p className="text-sm text-gray-900">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
