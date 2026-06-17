import { useState, useEffect } from 'react'
import { FiArrowUp } from 'react-icons/fi'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return visible ? (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-50 w-11 h-11 bg-[#ffe44d] border-2 border-black flex items-center justify-center font-bold hover:bg-black hover:text-[#ffe44d] transition-colors"
      style={{ boxShadow: '3px 3px 0 #000' }}
      aria-label="Scroll to top"
    >
      <FiArrowUp size={20} />
    </button>
  ) : null
}
