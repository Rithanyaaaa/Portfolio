import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import emailjs from '@emailjs/browser'

const info = [
  { icon: <FiMail size={18} />, label: 'Email', value: 'rithanya0620@gmail.com', href: 'mailto:rithanya0620@gmail.com' },
  { icon: <FiPhone size={18} />, label: 'Phone', value: '+91 7358821254', href: 'tel:+917358821254' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'linkedin.com/Rithanya-K', href: 'https://www.linkedin.com/in/rithanya-k-857a98333' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/Rithanya-K', href: 'https://github.com/Rithanyaaaa' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message }
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
    }
    setTimeout(() => setStatus(null), 5000)
  }

  return (
    <section id="contact" className="py-20 bg-[#f5f0e8] border-t-2 border-black">
      <div className="section">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
          <h2 className="section-title"><span>Contact</span></h2>
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-black uppercase font-mono mb-2">Let's Connect</h3>
              <p className="text-gray-600 mb-6 border-l-4 border-black pl-3">
                Open to internship opportunities, collaborations, and full-time roles.
              </p>
              <div className="flex flex-col gap-3">
                {info.map(({ icon, label, value, href }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"
                    className="flex items-center gap-4 border-2 border-black bg-white p-3 hover:bg-[#ffe44d] transition-colors group"
                    style={{ boxShadow: '3px 3px 0 #000' }}>
                    <div className="w-9 h-9 border-2 border-black bg-[#ffe44d] group-hover:bg-white flex items-center justify-center transition-colors">{icon}</div>
                    <div>
                      <p className="text-xs font-mono font-bold uppercase text-gray-500">{label}</p>
                      <p className="font-bold text-sm">{value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="neo-card p-6 flex flex-col gap-4">
              {status === 'success' && (
                <div className="bg-[#b8f0a0] border-2 border-black px-4 py-3 font-mono font-bold text-sm">
                  ✓ Message sent successfully!
                </div>
              )}
              {status === 'error' && (
                <div className="bg-[#ff90e8] border-2 border-black px-4 py-3 font-mono font-bold text-sm">
                  ✗ Failed to send. Please try again.
                </div>
              )}
              <input type="text" placeholder="Your Name" required value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="neo-input" />
              <input type="email" placeholder="Your Email" required value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="neo-input" />
              <textarea rows={4} placeholder="Your Message" required value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="neo-input resize-none" />
              <button type="submit" disabled={status === 'sending'}
                className="neo-btn flex items-center justify-center gap-2 font-mono disabled:opacity-60 disabled:cursor-not-allowed">
                <FiSend size={16} />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
