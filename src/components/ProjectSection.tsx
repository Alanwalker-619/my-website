import p1 from '../assets/projects/placeholder1.svg'
import p2 from '../assets/projects/placeholder2.svg'
import p3 from '../assets/projects/placeholder3.svg'
import p4 from '../assets/projects/placeholder4.svg'

interface ProjectItem {
  title: string
  insight: string
  image: string
  github: string
}

const projects: ProjectItem[] = [
  {
    title: 'Personal Brand Site',
    insight: '用 React + 粒子动画构建的个人品牌站，支持亮/暗色模式切换',
    image: p1,
    github: 'https://github.com/username/my-website',
  },
  {
    title: 'Data Dashboard',
    insight: '基于真实业务数据的可视化看板，支持多维度筛选与实时更新',
    image: p2,
    github: 'https://github.com/username/data-dashboard',
  },
  {
    title: 'AI Chat Interface',
    insight: '集成大语言模型的对话界面，探索人机交互的边界与可能性',
    image: p3,
    github: 'https://github.com/username/ai-chat',
  },
  {
    title: 'Analytics Pipeline',
    insight: '端到端数据管道：从采集、清洗到分析报告的自动化工作流',
    image: p4,
    github: 'https://github.com/username/analytics-pipeline',
  },
]

export default function ProjectSection() {
  return (
    <section id="projects" className="py-24 px-8 scroll-margin-top-[64px]">
      {/* Section 标题区 */}
      <div className="text-center mb-16">
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--accent)] mb-4">
          Portfolio
        </p>
        <h2 className="text-4xl font-semibold text-[var(--text-h)] tracking-tight">
          我的项目
        </h2>
      </div>

      {/* 卡片网格 */}
      <div className="grid grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group rounded-xl border border-[var(--border)] bg-[var(--code-bg)] overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(170,59,255,0.15)] transition-all duration-300"
          >
            {/* 截图区 */}
            <div className="relative w-full aspect-video bg-[var(--border)] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>

            {/* 信息区 */}
            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-base font-semibold text-[var(--text-h)] text-left">
                {project.title}
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed text-left">
                {project.insight}
              </p>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 w-fit"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
