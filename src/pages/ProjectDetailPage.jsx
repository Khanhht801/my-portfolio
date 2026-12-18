import React, { useLayoutEffect } from 'react';
import { PROJECTS, PROJECTS_BY_SLUG, brandLogo, getProjectNeighbors } from '../data/projects.mjs';
import { initProjectPageMotion } from './project-motion.mjs';

function Icon({ name }) {
  const paths = {
    arrowLeft: <path d="M19 12H5m6-6-6 6 6 6" />,
    arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
    code: <path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 4l-4 16" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18" /></>,
    layers: <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />,
    math: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M8 6h8M8 11h1m6 0h1m-8 4h1m6 0h1m-8 4h1m6 0h1" /></>,
    book: <><path d="M12 5v16M3 3l9 2 9-2v16l-9 2-9-2V3Z" /><path d="m6 7 3 .7m6 0 3-.7" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
    share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6" /></>,
    screen: <><rect x="3" y="3" width="18" height="14" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
    database: <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0" /></>,
    shield: <><path d="M12 2 4 5v6c0 5 3.3 8.6 8 11 4.7-2.4 8-6 8-11V5l-8-3Z" /><path d="m8.5 12 2.3 2.3 4.7-4.7" /></>,
    spark: <path d="M12 3 14.4 9.6 21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" />,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8.5 12.2 2.4 2.4 4.6-5.1" /></>,
    bulb: <><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4Z" /><path d="M12 1v1M2 9H1m22 0h-1M4 3l1 1m14 0 1-1" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    flag: <path d="M5 2h2v2c4-3 7 3 12 0v11c-5 3-8-3-12 0v7H5Z" fill="currentColor" stroke="none" />,
    external: <path d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />,
    github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
  };
  return (
    <svg className="pd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function RichText({ text }) {
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith('`') && part.endsWith('`')
      ? <code className="pd-inline-code" key={idx}>{part.slice(1, -1)}</code>
      : <React.Fragment key={idx}>{part}</React.Fragment>,
  );
}

export default function ProjectDetailPage({ slug }) {
  const project = PROJECTS_BY_SLUG[slug] || PROJECTS[0];
  const { prev, next } = getProjectNeighbors(project.slug);
  const stripItems = project.stackSummary.split('·').map((part) => part.trim()).filter(Boolean);

  useLayoutEffect(() => initProjectPageMotion(document), [project.slug]);

  return (
    <div className="pd-page" id="top">
      <div className="pd-scroll-progress" id="pd-scroll-progress" aria-hidden="true" />

      {/* Floating Pill Frosted Glass Navbar — matches homepage site-header */}
      <div className="pd-header-slot">
        <header className="pd-header" id="pd-header">
          <div className="pd-header__inner">
            <div className="pd-header__left">
              <a className="pd-brand" href="../../" aria-label="Khanhht - Trang chủ">
                <img src={brandLogo} alt="" width={34} height={34} className="pd-brand__logo" />
                <span>Khanhht</span>
              </a>
              <span className="pd-header__sep" aria-hidden="true">/</span>
              <a className="pd-back-pill" href="../../#work">
                <Icon name="arrowLeft" />
                <span>Dự án</span>
              </a>
            </div>

            <nav className="pd-header__nav" aria-label="Điều hướng trong trang dự án">
              <a className="pd-nav-link nav-link-active" href="#overview">Tổng quan</a>
              <a className="pd-nav-link" href="#story">Bài toán</a>
              <a className="pd-nav-link" href="#highlights">Điểm nổi bật</a>
              <a className="pd-nav-link" href="#architecture">Kỹ thuật</a>
              <a className="pd-nav-link" href="#takeaways">Tổng kết</a>
            </nav>

            <div className="pd-header__actions">
              {project.githubUrl && (
                <a
                  className="pd-icon-btn"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Xem mã nguồn GitHub ${project.shortName}`}
                >
                  <Icon name="github" />
                </a>
              )}
              {project.liveUrl ? (
                <a className="pd-cta-pill pd-btn-shimmer" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <span>{project.liveLabel || 'XEM DEMO'}</span>
                  <Icon name="external" />
                </a>
              ) : project.contactCta ? (
                <a className="pd-cta-pill pd-btn-shimmer" href="../../#contact">
                  <span>LIÊN HỆ</span>
                  <Icon name="arrowRight" />
                </a>
              ) : (
                <a className="pd-cta-pill pd-btn-shimmer" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <span>MÃ NGUỒN</span>
                  <Icon name="arrowRight" />
                </a>
              )}
            </div>
          </div>
        </header>
      </div>

      <main className="pd-main">
        {/* ======================================================
            HERO — 2-Column Editorial Composition (mirrors Homepage Hero)
            Left: Playful pill badges, bold H1 w/ orange arc & spark, CTAs, 3 stats
            Right: Live showcase framed by blue organic blob, orange ring,
                   swoosh SVG, 4-point spark & 2 tilted floating badges
            Bottom: Signature Electric Blue Skill Strip with glowing diamonds
           ====================================================== */}
        <section className="pd-hero" id="overview">
          <div className="pd-ambient-orb pd-ambient-orb--blue fx-orb" aria-hidden="true" />
          <div className="pd-ambient-orb pd-ambient-orb--amber fx-orb" aria-hidden="true" />
          <span className="pd-corner-index" aria-hidden="true">{project.index}</span>

          <div className="pd-container pd-hero__grid">
            {/* Left column: editorial copy */}
            <div className="pd-hero__copy">
              <div className="pd-hero__badges">
                <span className="pd-hello-pill">
                  <i aria-hidden="true" />
                  Case Study {project.index} / 05
                </span>
                <span className="pd-status-pill">
                  <span className="pd-status-dot" aria-hidden="true" />
                  {project.eyebrow}
                </span>
              </div>

              <h1 className="pd-hero__title">
                {project.titlePrefix}
                <span className="pd-title-accent">{project.titleAccent}</span>
              </h1>

              <p className="pd-hero__summary">{project.summary}</p>

              <ul className="pd-hero__meta" aria-label="Thông tin tổng quan dự án">
                <li><Icon name="code" /><span>{project.role}</span></li>
                <li><Icon name="calendar" /><span>{project.year}</span></li>
              </ul>

              <div className="pd-hero__cta">
                {project.liveUrl && (
                  <a className="pd-btn pd-btn--primary pd-btn-shimmer" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <span>{project.liveLabel || 'Xem bản demo'}</span>
                    <Icon name="external" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    className={`pd-btn ${project.liveUrl ? 'pd-btn--amber-outline' : 'pd-btn--primary pd-btn-shimmer'}`}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="github" />
                    <span>Mã nguồn GitHub</span>
                  </a>
                )}
                {project.contactCta && (
                  <a className="pd-btn pd-btn--primary pd-btn-shimmer" href="../../#contact">
                    <span>Trao đổi về dự án</span>
                    <Icon name="arrowRight" />
                  </a>
                )}
                <a className="pd-btn pd-btn--ghost" href="../../#work">
                  <Icon name="arrowLeft" />
                  <span>Quay lại dự án</span>
                </a>
              </div>

              {/* 3 compact editorial metric tiles */}
              <ul className="pd-stats" aria-label="Điểm nhấn kỹ thuật">
                {project.stats.map((stat, idx) => (
                  <li className="pd-stat pd-card-spot" key={stat.label}>
                    <span className="pd-stat__idx">0{idx + 1}</span>
                    <strong>{stat.value}</strong>
                    <small>{stat.label}</small>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Signature organic layered visual stage */}
            <div className="pd-hero__visual">
              <div className="pd-stage">
                <div className="pd-stage__blob" aria-hidden="true" />
                <div className="pd-stage__ring" aria-hidden="true" />

                <svg className="pd-stage__swoosh" aria-hidden="true" viewBox="0 0 600 240" fill="none" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="pd-swoosh-orange" x1="0%" y1="0%" x2="100%" y2="65%">
                      <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                      <stop offset="15%" stopColor="currentColor" />
                      <stop offset="45%" stopColor="currentColor" />
                      <stop offset="80%" stopColor="currentColor" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M40 20C-20 110 85 210 315 225C415 232 495 215 575 182" stroke="url(#pd-swoosh-orange)" strokeWidth="3.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>

                <svg className="pd-stage__spark" aria-hidden="true" viewBox="0 0 48 48" fill="none">
                  <path d="M24 2c1.4 13.7 8.3 20.6 22 22-13.7 1.4-20.6 8.3-22 22C22.6 32.3 15.7 25.4 2 24 15.7 22.6 22.6 15.7 24 2Z" fill="currentColor" />
                </svg>

                <span className="pd-float-badge pd-float-badge--top" aria-hidden="true">
                  {project.role.toUpperCase()}
                </span>
                <span className="pd-float-badge pd-float-badge--bottom" aria-hidden="true">
                  <span className="pd-float-dot" />
                  {project.liveUrl ? `LIVE · ${project.year}` : `${project.year} · CASE STUDY`}
                </span>

                <figure className="pd-browser">
                  <div className="pd-browser__bar" aria-hidden="true">
                    <div className="pd-browser__dots"><i /><i /><i /></div>
                    <span>{project.barLabel}</span>
                    <Icon name={project.liveUrl ? 'external' : 'github'} />
                  </div>
                  <div className="pd-browser__media">
                    <img
                      src={project.heroImage}
                      width={project.heroWidth}
                      height={project.heroHeight}
                      alt={project.heroAlt}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </div>

          {/* Signature bottom blue expertise ribbon */}
          <div className="pd-skill-strip" aria-label="Công nghệ cốt lõi của dự án">
            <div className="pd-skill-strip__inner">
              {stripItems.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && <i aria-hidden="true" />}
                  <span>{item.toUpperCase()}</span>
                </React.Fragment>
              ))}
              <i aria-hidden="true" />
              <span>{project.role.toUpperCase()}</span>
            </div>
          </div>
        </section>

        {/* ======================================================
            01 & 02. PROBLEM & SOLUTION — Editorial Split (About DNA)
           ====================================================== */}
        <section className="pd-section pd-section--cream" id="story" aria-labelledby="pd-story-title">
          <span className="pd-corner-index" aria-hidden="true">01</span>
          <i className="pd-deco-orb pd-deco-orb--left fx-orb" aria-hidden="true" />
          <i className="pd-deco-spark pd-deco-spark--right fx-spark" aria-hidden="true" />

          <div className="pd-container">
            <header className="pd-sec-header">
              <span className="pd-kicker"><i aria-hidden="true" />PROBLEM &amp; APPROACH / 01</span>
              <h2 className="pd-sec-title" id="pd-story-title">
                Bài toán <span>&amp; giải pháp.</span>
              </h2>
              <p>Đi từ nhu cầu thực tế của người dùng đến cách tổ chức kiến trúc và triển khai chi tiết.</p>
            </header>

            <div className="pd-story-grid">
              <article className="pd-glass-panel pd-card-spot" data-pd-reveal="card">
                <span className="pd-sweep-window" aria-hidden="true"><span className="pd-sweep" /></span>
                <div className="pd-panel-head">
                  <span className="pd-badge-num">01</span>
                  <div>
                    <span className="pd-panel-kicker">CHALLENGE</span>
                    <h3>Mục tiêu &amp; Thách thức</h3>
                  </div>
                </div>
                <p className="pd-panel-body">{project.problem}</p>
                <div className="pd-quote-pill">
                  <span>Tập trung trải nghiệm thật &amp; hiệu quả sử dụng.</span>
                </div>
              </article>

              <article className="pd-glass-panel pd-glass-panel--accent pd-card-spot" data-pd-reveal="card">
                <span className="pd-sweep-window" aria-hidden="true"><span className="pd-sweep" /></span>
                <div className="pd-panel-head">
                  <span className="pd-badge-num pd-badge-num--amber">02</span>
                  <div>
                    <span className="pd-panel-kicker">SOLUTION &amp; ROLE</span>
                    <h3>Đóng góp đã triển khai</h3>
                  </div>
                </div>
                <ul className="pd-diamond-list">
                  {project.contributions.map((item) => <li key={item}><RichText text={item} /></li>)}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* ======================================================
            OPTIONAL USER JOURNEY — 5-Step Flow Strip
           ====================================================== */}
        {project.journey && (
          <section className="pd-section pd-section--sky" aria-labelledby="pd-journey-title">
            <span className="pd-corner-index" aria-hidden="true">02</span>
            <svg className="pd-bg-waves fx-wave" viewBox="0 0 1200 500" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-80 120C280 280 620 20 1280 260" />
              <path d="M-120 220C320 380 680 90 1320 340" />
            </svg>

            <div className="pd-container">
              <header className="pd-sec-header">
                <span className="pd-kicker"><i aria-hidden="true" />USER FLOW / WORKFLOW</span>
                <h2 className="pd-sec-title" id="pd-journey-title">
                  Hành trình <span>sử dụng.</span>
                </h2>
                <p>Năm bước liền mạch giúp người dùng thao tác rõ ràng từ lúc bắt đầu đến khi hoàn thành.</p>
              </header>

              <ol className="pd-journey">
                {project.journey.map((step, index) => (
                  <li className="pd-journey__step pd-card-spot" key={step.title} data-pd-reveal="scale">
                    <div className="pd-journey__top">
                      <span className="pd-journey__icon"><Icon name={step.icon} /></span>
                      <span className="pd-journey__num">0{index + 1}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ======================================================
            03. VISUAL FEATURES & HIGHLIGHTS — WorkProcess Glass Showcase DNA
           ====================================================== */}
        <section className="pd-section pd-section--process" id="highlights" aria-labelledby="pd-highlights-title">
          <div className="pd-process-wash" aria-hidden="true" />
          <div className="pd-process-ambience" aria-hidden="true">
            <i className="pd-glass-orb pd-glass-orb--one fx-orb" />
            <i className="pd-glass-orb pd-glass-orb--two fx-orb" />
            <i className="pd-deco-spark pd-deco-spark--left fx-spark" />
            <i className="pd-deco-spark pd-deco-spark--bottom fx-spark" />
          </div>
          <span className="pd-corner-index" aria-hidden="true">03</span>

          <div className="pd-container">
            <header className="pd-sec-header">
              <span className="pd-kicker"><i aria-hidden="true" />PRODUCT SHOWCASE / 03</span>
              <h2 className="pd-sec-title" id="pd-highlights-title">
                Giao diện &amp; <span>điểm nổi bật.</span>
              </h2>
              <p>Các màn hình thực tế và tính năng cốt lõi tạo nên trải nghiệm hoàn chỉnh của sản phẩm.</p>
            </header>

            {project.visualFeatures && (
              <div className="pd-feature-stage">
                <div className="pd-feature-rail" aria-hidden="true" />
                <div className="pd-feature-rows">
                  {project.visualFeatures.map((feature, index) => (
                    <article
                      className={`pd-feature-card pd-card-spot${index % 2 ? ' pd-feature-card--reverse' : ''}`}
                      key={feature.title}
                      data-pd-reveal="card"
                    >
                      <span className="pd-feature-node" aria-hidden="true" />
                      <span className="pd-sweep-window" aria-hidden="true"><span className="pd-sweep" /></span>
                      <span className="pd-feature-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>

                      <div className="pd-feature-card__media-wrap">
                        <div className="pd-feature-card__backdrop" aria-hidden="true" />
                        <figure className="pd-feature-card__media">
                          <img
                            src={feature.image}
                            width={feature.width}
                            height={feature.height}
                            alt={feature.alt}
                            loading="lazy"
                            decoding="async"
                          />
                        </figure>
                      </div>

                      <div className="pd-feature-card__copy">
                        <span className="pd-feature-pill">
                          <Icon name={feature.icon} />
                          SCREEN 0{index + 1}
                        </span>
                        <h3>{feature.title}</h3>
                        <p><RichText text={feature.text} /></p>
                        <div className="pd-feature-tag">
                          <span className="pd-feature-tag__dot" aria-hidden="true" />
                          <span>Giao diện thực tế đã triển khai</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {project.galleryCards && (
              <div className="pd-gallery-grid">
                {project.galleryCards.map((card, idx) => (
                  <article className="pd-gallery-card pd-card-spot" key={card.title} data-pd-reveal="scale">
                    <div className="pd-gallery-card__media">
                      <img
                        src={card.image}
                        width={card.width}
                        height={card.height}
                        alt={card.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="pd-gallery-card__num" aria-hidden="true">0{idx + 1}</span>
                    </div>
                    <div className="pd-gallery-card__body">
                      <span className="pd-gallery-card__icon"><Icon name={card.icon} /></span>
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {project.highlights && (
              <div className="pd-highlights-grid">
                {project.highlights.map((item, idx) => (
                  <article className="pd-highlight-card pd-card-spot" key={item.title} data-pd-reveal="scale">
                    <div className="pd-highlight-card__top">
                      <span className="pd-highlight-card__num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="pd-highlight-card__icon"><Icon name="check" /></span>
                    </div>
                    <h3>{item.title}</h3>
                    <p><RichText text={item.text} /></p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ======================================================
            04. TECH STACK & ARCHITECTURE — Capabilities Editorial DNA
           ====================================================== */}
        <section className="pd-section pd-section--cream" id="architecture" aria-labelledby="pd-arch-title">
          <span className="pd-corner-index" aria-hidden="true">04</span>
          <i className="pd-deco-orb pd-deco-orb--right fx-orb" aria-hidden="true" />

          <div className="pd-container">
            <header className="pd-sec-header">
              <span className="pd-kicker"><i aria-hidden="true" />TECH STACK / 04</span>
              <h2 className="pd-sec-title" id="pd-arch-title">
                Kiến trúc &amp; <span>công nghệ.</span>
              </h2>
              <p>Các công nghệ, cấu trúc mã nguồn và công cụ kiểm thử thực tế được dùng trong dự án.</p>
            </header>

            <div className="pd-tech-grid">
              {project.techColumns.map((col, idx) => (
                <article className="pd-tech-card pd-card-spot" key={col.title} data-pd-reveal="scale">
                  <div className="pd-tech-card__head">
                    <span className={`pd-tech-card__pill${idx === 1 ? ' pd-tech-card__pill--amber' : ''}`}>
                      <Icon name={col.icon} />
                      <span>0{idx + 1}</span>
                    </span>
                    <h3>{col.title}</h3>
                  </div>
                  <ul>
                    {col.items.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            05. FINAL NOTE & NEXT STEPS — WorkProcess Note Banner DNA
           ====================================================== */}
        <section className="pd-section pd-section--sky" id="takeaways" aria-labelledby="pd-takeaways-title">
          <span className="pd-corner-index" aria-hidden="true">05</span>

          <div className="pd-container">
            <aside className="pd-final-note" data-pd-reveal="card">
              <div className="pd-final-note__head">
                <p className="pd-final-note__kicker">
                  <Icon name="flag" />
                  <span>FINAL NOTE / 05</span>
                  <i aria-hidden="true" />
                </p>
                <h2 id="pd-takeaways-title">
                  Bài học rút ra. <span>Giá trị thực.</span> <em>Hướng đi tiếp.</em>
                </h2>
              </div>

              <div className="pd-closing-grid">
                <article className="pd-callout pd-callout--blue">
                  <span className="pd-callout__icon"><Icon name="bulb" /></span>
                  <div>
                    <h3>Bài học rút ra</h3>
                    <p>{project.lesson}</p>
                  </div>
                </article>
                <article className="pd-callout pd-callout--amber">
                  <span className="pd-callout__icon"><Icon name="target" /></span>
                  <div>
                    <h3>Hướng phát triển tiếp theo</h3>
                    <p>{project.nextStep}</p>
                  </div>
                </article>
              </div>

              <div className="pd-final-note__actions">
                {project.liveUrl && (
                  <a className="pd-btn pd-btn--primary pd-btn-shimmer" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <span>{project.liveLabel || 'Mở bản demo'}</span>
                    <Icon name="external" />
                  </a>
                )}
                {project.githubUrl && (
                  <a className="pd-btn pd-btn--amber-outline" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" />
                    <span>Xem mã nguồn trên GitHub</span>
                  </a>
                )}
                {project.contactCta && (
                  <a className="pd-btn pd-btn--primary pd-btn-shimmer" href="../../#contact">
                    <span>Liên hệ trao đổi</span>
                    <Icon name="arrowRight" />
                  </a>
                )}
              </div>

              {/* Signature dashed orange flight curve + paper plane SVG */}
              <svg className="pd-final-note__flight" viewBox="0 0 440 160" fill="none" aria-hidden="true">
                <path d="M8 149C95 75 219 166 325 67" stroke="#f8a21b" strokeWidth="1.6" strokeDasharray="7 7" />
                <circle cx="8" cy="149" r="5" fill="#ffba3b" />
                <path d="m318 58 57-24-23 57-9-27Z" fill="#ffad28" />
                <path d="m318 58 25 6 32-30Z" fill="#ffd477" />
                <path d="m343 64 9 27 3-39 20-18Z" fill="#ff8a00" />
              </svg>
            </aside>

            {/* Prev / Next Editorial Project Cards with live preview thumbs */}
            <nav className="pd-pager" aria-label="Chuyển sang dự án khác">
              {prev && (
                <a className="pd-pager__card pd-card-spot" href={`../${prev.slug}/`}>
                  <figure className="pd-pager__thumb">
                    <img src={prev.heroImage} width={320} height={180} alt="" loading="lazy" decoding="async" />
                    <span>{prev.index}</span>
                  </figure>
                  <div className="pd-pager__info">
                    <span className="pd-pager__dir"><Icon name="arrowLeft" />DỰ ÁN TRƯỚC</span>
                    <strong>{prev.shortName}</strong>
                    <small>{prev.stackSummary}</small>
                  </div>
                </a>
              )}
              {next && (
                <a className="pd-pager__card pd-pager__card--next pd-card-spot" href={`../${next.slug}/`}>
                  <div className="pd-pager__info">
                    <span className="pd-pager__dir">DỰ ÁN TIẾP THEO<Icon name="arrowRight" /></span>
                    <strong>{next.shortName}</strong>
                    <small>{next.stackSummary}</small>
                  </div>
                  <figure className="pd-pager__thumb">
                    <img src={next.heroImage} width={320} height={180} alt="" loading="lazy" decoding="async" />
                    <span>{next.index}</span>
                  </figure>
                </a>
              )}
            </nav>
          </div>
        </section>
      </main>

      {/* Matching Navy Grid Footer (exact Homepage Footer DNA) */}
      <footer className="pd-footer">
        <div className="pd-footer__grid-bg" aria-hidden="true" />
        <div className="pd-container pd-footer__inner">
          <div className="pd-footer__brand">
            <img src={brandLogo} alt="" width={32} height={32} />
            <strong>Khanhht</strong>
            <span>Lập trình viên Fullstack</span>
          </div>
          <div className="pd-footer__links">
            <a href="../../#work">Tất cả dự án</a>
            <a href="https://github.com/Khanhht801" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="../../#contact">Liên hệ</a>
            <a href="#top">Lên Đầu Trang ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
