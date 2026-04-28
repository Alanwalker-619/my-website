import { useEffect, useRef, useState } from 'react'

const FORMSPREE_ID = 'YOUR_FORM_ID'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="fade-up py-24 px-8"
    >
      {/* 标题区 */}
      <div className="text-center mb-16">
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--accent)] mb-4">
          Contact
        </p>
        <h2 className="text-4xl font-semibold text-[var(--text-h)] tracking-tight">
          联系我
        </h2>
      </div>

      {/* 左右两栏 */}
      <div className="flex gap-12 items-start max-w-5xl mx-auto">

        {/* 左栏：Slogan */}
        <div className="flex-1 pt-2">
          <h3 className="text-2xl font-semibold text-[var(--text-h)] leading-snug tracking-tight mb-4">
            Let's build something<br />cool together.
          </h3>
          <p className="text-[var(--text)] text-sm leading-relaxed">
            无论是项目合作、技术交流，还是只是想打个招呼，都欢迎给我留言。
          </p>

          {/* 社交图标 */}
          <div className="flex gap-5 mt-8">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-[var(--text)] hover:text-[var(--accent)] hover:scale-110 active:scale-95 transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* 右栏：表单 */}
        <div className="flex-[1.2]">
          {status === 'success' ? (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--accent)]">
                <circle cx="12" cy="12" r="10" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12l3 3 5-5" />
              </svg>
              <p className="text-[var(--text-h)] font-medium">消息已发送，期待与你连接！</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* 姓名 */}
              <div>
                <label className="block text-xs font-mono tracking-widest uppercase text-[var(--text)] mb-2">姓名</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="你的名字"
                  className="w-full bg-transparent border-b-2 border-[var(--border)] focus:border-[var(--accent)] outline-none py-2 text-[var(--text-h)] placeholder:text-[var(--text)] placeholder:opacity-40 transition-colors duration-200"
                />
              </div>

              {/* 邮箱 */}
              <div>
                <label className="block text-xs font-mono tracking-widest uppercase text-[var(--text)] mb-2">邮箱</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b-2 border-[var(--border)] focus:border-[var(--accent)] outline-none py-2 text-[var(--text-h)] placeholder:text-[var(--text)] placeholder:opacity-40 transition-colors duration-200"
                />
              </div>

              {/* 留言 */}
              <div>
                <label className="block text-xs font-mono tracking-widest uppercase text-[var(--text)] mb-2">留言</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="写下你想说的..."
                  className="w-full bg-transparent border-b-2 border-[var(--border)] focus:border-[var(--accent)] outline-none py-2 text-[var(--text-h)] placeholder:text-[var(--text)] placeholder:opacity-40 transition-colors duration-200 resize-none"
                />
              </div>

              {/* 提交按钮 */}
              <div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-8 py-2.5 rounded-full border border-[var(--accent-border)] text-[var(--accent)] text-sm font-medium tracking-wide hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] hover:shadow-[0_4px_20px_rgba(170,59,255,0.3)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? '发送中…' : '发送消息'}
                </button>
                {status === 'error' && (
                  <p className="mt-2 text-xs text-red-500">发送失败，请稍后重试。</p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/username',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:your@email.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/username',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/username',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]
