import ParticleCanvas from './ParticleCanvas'

interface HeroSectionProps {
  isDark: boolean
}

export default function HeroSection({ isDark }: HeroSectionProps) {
  const handleCTA = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* 粒子背景层（fixed 定位，铺满真实视口） */}
      <ParticleCanvas isDark={isDark} />

      {/* 内容层 */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
        {/* 职业标签 */}
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--accent)]">

        </p>

        {/* 姓名 */}
        <h1 className="text-[var(--text-h)] font-semibold leading-tight">
          Charles
        </h1>

        {/* 一句话介绍 */}
        <p className="max-w-md text-[var(--text)] text-lg leading-relaxed">
          一半是数据科学的理性，一半是产品逻辑的感性
        </p>

        {/* CTA 按钮 */}
        <a
          href="#projects"
          onClick={handleCTA}
          className="mt-4 inline-block px-8 py-3 rounded-full border border-[var(--accent-border)] text-[var(--accent)] text-sm font-medium tracking-wide hover:bg-[var(--accent-bg)] transition-colors cursor-pointer"
        >
          查看我的项目
        </a>
      </div>
    </section>
  )
}
