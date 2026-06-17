import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import { SiLeetcode, SiCodechef } from 'react-icons/si'

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center bg-[#f5f0e8] pt-20">
      <div className="section w-full">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-block bg-[#ff90e8] border-2 border-black px-4 py-1 font-mono font-bold text-sm uppercase mb-4" style={{ boxShadow: '3px 3px 0 #000' }}>
              Available for Hire
            </div>
            <h1 className="font-mono font-black text-6xl md:text-8xl uppercase leading-none mb-2 bg-[#ffe44d] px-2">
              Rithanya
              <span className=""> K</span>
            </h1>
            <p className="font-bold text-xl uppercase tracking-widest text-gray-600 mb-6 font-mono">
              Aspiring Full-Stack Developer
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8 max-w-lg border-l-4 border-black pl-4">
              Computer and Communication Engineering student passionate about web development.
              I build scalable web applications and love solving complex problems.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="#contact" className="neo-btn flex items-center gap-2 font-mono">
                <FiMail size={16} /> Ping Me
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="neo-btn-dark flex items-center gap-2 font-mono">
                <FiDownload size={16} /> Resume
              </a>
            </div>
            <div className="flex gap-3">
              {[
                { icon: <FiGithub size={18} />, href: 'https://github.com/Rithanyaaaa' },
                { icon: <FiLinkedin size={18} />, href: 'https://www.linkedin.com/in/rithanya-k-857a98333' },
                { icon: <SiLeetcode size={18} />, href: 'https://leetcode.com/u/rithanya06/' },
                { icon: <SiCodechef size={18} />, href: '#' },
              ].map(({ icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                  className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center hover:bg-[#ffe44d] transition-colors"
                  style={{ boxShadow: '2px 2px 0 #000' }}>
                  {icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 border-2 border-black overflow-hidden"
                style={{ boxShadow: '8px 8px 0 #000' }}>
                <img
                  src="https://img.sanishtech.com/u/f7442da2249a7c83f0b9e29f599b8d4b.jpeg"
                  alt="Rithanya K"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#ff90e8] border-2 border-black px-4 py-2 font-mono font-bold text-sm"
                style={{ boxShadow: '3px 3px 0 #000' }}>
                Available for Hire
              </div>
              <div className="absolute -top-4 -left-4 bg-[#90d5ff] border-2 border-black px-4 py-2 font-mono font-bold text-sm"
                style={{ boxShadow: '3px 3px 0 #000' }}>
                Aspiring Developer
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
