import React from 'react';

export default function Hero() {
  return (
    <>
{/* ============================================================
     02. HERO SECTION
     - Banner chính: tiêu đề, headline gradient, CTA, chân dung
     - Có hiệu ứng blob + orb trang trí
     - Selector JS phụ thuộc:
   + .reveal-on-scroll.is-visible (IntersectionObserver)
   + .hero-frame, .hero-frame-line (optional - hiện không dùng trong markup)
============================================================ */}
<section className="hero-section relative overflow-hidden border-b border-[#E7E5E4] flex items-center py-8 lg:py-6" id="hero">
  {/* Decorative blue gradient orbs */}
  <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#007BFF]/10 via-[#60A5FA]/8 to-transparent -translate-y-1/2 translate-x-1/3 pointer-events-none blur-3xl" aria-hidden="true" />
  <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#007BFF]/10 via-[#93C5FD]/8 to-transparent translate-y-1/2 -translate-x-1/4 pointer-events-none blur-3xl" aria-hidden="true" />
  <div className="absolute top-1/2 left-1/3 w-[200px] h-[200px] rounded-full bg-gradient-to-br from-[#F59E0B]/8 to-transparent pointer-events-none blur-2xl" aria-hidden="true" />
  <div className="hero-inner max-w-site mx-auto px-6 relative z-10 w-full">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
      {/* Left Column (7 cols): Editorial Headline & Copy */}
      <div className="lg:col-span-7 flex flex-col items-start reveal-on-scroll is-visible">
        {/* Category & Availability Meta Bar */}
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="hero-hello-badge" aria-hidden="true">
            <span /> Xin chào!
          </span>
          <div className="hero-availability badge-glow-pulse inline-flex items-center gap-2 px-2.5 py-1 bg-[#10B981]/10 border border-[#10B981]/30 rounded-xl text-[#10B981] font-mono text-xs font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            Sẵn sàng nhận việc thực tập / junior
          </div>
        </div>
        {/* Headline */}
        <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] tracking-tight text-[#292524] mb-4">
          <span className="text-2xl sm:text-3xl lg:text-[32px] font-bold block mb-1">Mình là{' '}
            <span className="hero-name-accent">Hoàng Thanh Khánh</span>
          </span>
          <span className="block animate-hero-line">Fullstack <span className="animated-text-gradient">Developer</span></span>
        </h1>
        {/* Supporting copy */}
        <p className="hero-description text-base md:text-lg text-[#44403C] font-normal leading-relaxed mb-6 max-w-2xl animate-booted" data-anim="animate__fadeInUp" data-delay="0.15">
          Tôi là sinh viên ngành Tin học ứng dụng, có kinh nghiệm quản lý website và phát triển các dự án web trong quá trình học. Tôi đang tìm cơ hội thực tập hoặc vị trí Junior Fullstack.
        </p>
        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto" data-stagger="">
          <a className="btn-shimmer animate-booted group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007BFF] text-white font-sans font-medium text-base hover:bg-[#0056CC] active:bg-[#0056CC] shadow-md hover:shadow-lg transition-all focus:ring-2 focus:ring-offset-2 focus:ring-[#007BFF]" data-anim="animate__fadeInUp" data-delay="0.05" href="#work">
            <span className="">Xem dự án tiêu biểu</span>
            <svg aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
              </path>
            </svg>
          </a>
          <a className="hero-cv-link animate-booted group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/80 backdrop-blur-sm border border-[#E7E5E4] text-[#292524] font-sans font-medium text-base hover:bg-white hover:border-[#007BFF] hover:text-[#007BFF] transition-all shadow-sm hover:shadow-md focus:ring-2 focus:ring-[#292524]" data-anim="animate__fadeInUp" data-delay="0.15" href="CV - Hoàng Thanh Khánh - Fullstack.pdf?v=1d70854a" target="_blank" rel="noopener noreferrer">
            <span className="">Xem CV</span>
            <svg aria-hidden="true" className="w-4 h-4 text-[#78716C] transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M15 3h6v6m0-6L10 14m10-2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            </svg>
          </a>
        </div>
      </div>
      {/* Right Column (5 cols): Soft Organic Background + Minimalist Frame */}
      <div className="lg:col-span-5 lg:self-stretch reveal-on-scroll is-visible">
        <div className="relative mx-auto flex justify-center items-center lg:items-end h-full">
          {/* Portrait composition: blue organic shape + floating role badges. */}
          <div className="hero-portrait-stage relative z-10 w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]">
            <div className="relative aspect-[3/4] overflow-visible bg-transparent">
              <div className="hero-portrait-blob" aria-hidden="true" />
              <div className="hero-portrait-ring" aria-hidden="true" />
              <svg className="hero-portrait-swoosh" aria-hidden="true" viewBox="0 0 600 240" fill="none" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="hero-swoosh-orange" x1="0%" y1="0%" x2="100%" y2="65%">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                    <stop offset="12%" stopColor="currentColor" />
                    <stop offset="38%" stopColor="currentColor" />
                    <stop offset="76%" stopColor="currentColor" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M55 10C-25 100 80 210 305 225C405 234 480 220 565 188" stroke="url(#hero-swoosh-orange)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className="hero-portrait-spark" aria-hidden="true" viewBox="0 0 48 48" fill="none">
                <path d="M24 2c1.4 13.7 8.3 20.6 22 22-13.7 1.4-20.6 8.3-22 22C22.6 32.3 15.7 25.4 2 24 15.7 22.6 22.6 15.7 24 2Z" fill="currentColor" />
              </svg>
              <span className="hero-floating-badge hero-badge-role" aria-hidden="true">FULLSTACK DEVELOPER</span>
              <span className="hero-floating-badge hero-badge-status" aria-hidden="true">
                <span className="hero-badge-dot" /> OPEN TO INTERNSHIP
              </span>
              <img alt="Hoàng Thanh Khánh - Lập Trình Viên Fullstack" className="absolute z-10 inset-0 w-full h-full object-contain transition-transform duration-700 hover:scale-[1.03] drop-shadow-[0_24px_32px_rgba(0,65,150,0.16)]" loading="eager" decoding="async" fetchPriority="high" src="image/optimized/hero-840.webp" srcSet="image/optimized/hero-420.webp 420w, image/optimized/hero-840.webp 840w, image/optimized/hero-1086.webp 1086w" sizes="(min-width: 1024px) 420px, (min-width: 640px) 360px, 300px" width="840" height="1120" onError={(event) => { event.currentTarget.removeAttribute('srcset'); if (event.currentTarget.getAttribute('src') !== 'image/chandung2remove.png') event.currentTarget.src = 'image/chandung2remove.png'; }} />
            </div>
            {/* Subtle accent: chấm nhỏ trang trí, không che ảnh */}
            <div aria-hidden="true" className="orb-drift-slow absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-[#F59E0B]/20 to-transparent blur-xl pointer-events-none">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* Expertise strip: vừa neo chân ảnh, vừa giới thiệu nhanh chuyên môn. */}
  <div className="hero-skill-strip absolute bottom-0 left-0 right-0 z-20" aria-label="Chuyên môn chính">
    <div className="hero-skill-strip__inner">
      <span>WEB DEVELOPMENT</span><i aria-hidden="true" />
      <span>FRONTEND </span><i aria-hidden="true" />
      <span>BACKEND</span><i aria-hidden="true" />
      <span>RESPONSIVE UI</span>
    </div>
  </div>
</section>
    </>
  );
}
