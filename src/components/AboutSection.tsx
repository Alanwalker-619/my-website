import avatar from '../assets/avatar.svg'

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-8">
      {/* 标题区 */}
      <div className="text-center mb-16">
        <p className="font-mono text-sm tracking-widest uppercase text-[var(--accent)] mb-4">
          About
        </p>
        <h2 className="text-4xl font-semibold text-[var(--text-h)] tracking-tight">
          关于我
        </h2>
      </div>

      {/* 两栏容器 */}
      <div className="flex gap-12 items-start max-w-5xl mx-auto">
        {/* 左栏：照片 */}
        <div className="w-64 shrink-0">
          <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--border)]">
            <img
              src={avatar}
              alt="Charles"
              loading="lazy"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
        </div>

        {/* 右栏：三段式简介 */}
        <div className="flex-1 space-y-4 text-left pt-2">
          <p className="text-[var(--text)] leading-relaxed">
            你好，我是 Charles。我是一名数据科学家，也是一名产品思考者。我相信数据不只是数字，它是理解世界、做出更好决策的语言。
          </p>
          <p className="text-[var(--text)] leading-relaxed">
            过去几年，我在商业分析、用户行为建模与产品策略之间穿行，试图在理性的数字与感性的产品直觉之间找到平衡点。每一个模型背后，都是对真实问题的深度思考。
          </p>
          <p className="text-[var(--text)] leading-relaxed">
            这里是我的个人空间，我在这里分享我的探索、项目与洞见，希望能与同频的人产生连接。
          </p>
        </div>
      </div>

      {/* 品牌标签 */}
      <div className="flex justify-center mt-12">
        <span className="font-mono text-sm tracking-widest uppercase px-4 py-1.5 rounded-full border border-[var(--accent-border)] text-[var(--accent)]">
          Charles的个人空间
        </span>
      </div>
    </section>
  )
}
