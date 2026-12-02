/**
 * 全站装饰背景层（浅色主题）：柔和光晕 + 网格 + 多种多边形（三角形/六边形/菱形/斜切块）。
 * 纯 CSS 绘制，z-0 位于内容之下，各 section 半透明背景透出装饰。
 */
export function DecorBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* 浅色渐变底：白 → 淡蓝灰 */}
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#ffffff_0%,#f2f7fd_45%,#e9f1fb_100%)]" />

      {/* 细网格 */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(37,99,235,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.045) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 40% 20%, black 0%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 40% 20%, black 0%, transparent 85%)',
        }}
      />

      {/* 柔和光晕 */}
      <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-sky-300/20 blur-[140px]" />
      <div className="absolute -bottom-56 -right-32 h-[640px] w-[640px] rounded-full bg-blue-300/20 blur-[160px]" />

      {/* 多边形装饰 1：右上大三角形 */}
      <div
        className="absolute right-[-60px] top-[6%] h-[420px] w-[420px] bg-blue-500/[0.055]"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
      />
      {/* 多边形装饰 2：右上描边三角形 */}
      <div
        className="absolute right-[40px] top-[10%] h-[240px] w-[240px] border-2 border-blue-400/20"
        style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', background: 'transparent' }}
      />
      {/* 多边形装饰 3：左侧六边形 */}
      <div
        className="absolute -left-16 top-[38%] h-[280px] w-[280px] bg-sky-400/[0.06]"
        style={{ clipPath: 'polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0 50%)' }}
      />
      {/* 多边形装饰 4：右下菱形 */}
      <div
        className="absolute bottom-[12%] right-[8%] h-[200px] w-[200px] rotate-12 bg-blue-500/[0.05]"
        style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }}
      />
      {/* 多边形装饰 5：斜切块 */}
      <div
        className="absolute bottom-[6%] left-[6%] h-[160px] w-[320px] bg-sky-500/[0.045]"
        style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)' }}
      />
      {/* 多边形装饰 6：小菱形点缀 */}
      <div
        className="absolute left-[62%] top-[8%] h-16 w-16 rotate-45 border border-blue-400/25"
        style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }}
      />
      <div
        className="absolute bottom-[28%] left-[22%] h-10 w-10 rotate-12 bg-blue-400/20"
        style={{ clipPath: 'polygon(50% 0, 100% 38%, 82% 100%, 18% 100%, 0 38%)' }}
      />

      {/* 角落线框 */}
      <div className="absolute left-5 top-24 hidden h-24 w-24 border-l-2 border-t-2 border-blue-400/25 lg:block" />
      <div className="absolute bottom-24 right-5 hidden h-24 w-24 border-b-2 border-r-2 border-blue-400/25 lg:block" />
    </div>
  )
}
