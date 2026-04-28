import { useEffect, useState } from 'react'

const navLinks = [
  { label: '首页', id: 'home' },
  { label: '项目', id: 'projects' },
  { label: '联系我', id: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? 'bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-b border-[var(--border)]'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center h-full px-8">
        <span className="font-mono text-sm tracking-widest uppercase text-[var(--accent)] font-semibold select-none shrink-0">
          Charles
        </span>

        <ul className="flex flex-1 justify-evenly items-center list-none m-0 p-0">
          {navLinks.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="relative text-sm text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 tracking-wide cursor-pointer bg-transparent border-none p-0 font-[inherit] after:absolute after:bottom-[-3px] after:left-0 after:h-px after:w-0 after:bg-[var(--accent)] after:transition-all after:duration-200 hover:after:w-full"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
