import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t-2 border-[#ffe44d] py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-sm text-gray-400">
          © {new Date().getFullYear()} <span className="text-[#ffe44d] font-bold">Rithanya K</span> — Built with React & Tailwind
        </p>
        <div className="flex gap-3">
          {[FiGithub, FiLinkedin, FiMail].map((Icon, i) => (
            <a key={i} href="#"
              className="w-9 h-9 border-2 border-gray-600 flex items-center justify-center text-gray-400 hover:border-[#ffe44d] hover:text-[#ffe44d] transition-colors">
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
