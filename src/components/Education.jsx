import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#f5f0e8] text-black border-t-2 border-black">
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
          <h2 className="section-title text-black"><span className="bg-black text-[#000000] px-2">Education</span></h2>
          <div className="max-w-2xl mx-auto">
            <div className="border-2 border-black p-8 flex items-start gap-6" style={{ boxShadow: '6px 6px 0 #000' }}>
              <div className="w-14 h-14 bg-[#ffe44d] border-2 border-[#ffe44d] flex items-center justify-center text-black flex-shrink-0">
                <FiBookOpen size={26} />
              </div>
              <div>
                <h3 className="text-2xl font-black uppercase font-mono text-black">Bachelor of Engineering</h3>
                <p className="font-bold text-black mt-1 font-mono uppercase text-sm">Computer and Communication Engineering</p>
                <p className="text-gray-700 text-sm mt-2 font-mono">Currently Pursuing</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Data Structures', 'Algorithms', 'Web Development', 'Database Systems', 'Computer Networks'].map(s => (
                    <span key={s} className="text-xs border border-black text-black px-3 py-1 font-mono">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
