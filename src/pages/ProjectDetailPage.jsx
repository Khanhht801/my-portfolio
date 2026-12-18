import React, { useEffect } from 'react';
import { PROJECTS, PROJECTS_BY_SLUG, brandLogo, getProjectNeighbors } from '../data/projects.mjs';

function Icon({ name }) {
  const paths = {
    arrowLeft: <path d="M19 12H5m6-6-6 6 6 6" />,
    arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
    arrowUp: <path d="M12 19V5m-6 6 6-6 6 6" />,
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
    external: <path d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />,
    github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
  };
  return (
    <svg className="pd-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export default function ProjectDetailPage({ slug }) {
  const project = PROJECTS_BY_SLUG[slug] || PROJECTS[0];
  const { prev, next } = getProjectNeighbors(project.slug);

  useEffect(() => {
    const bar = document.getElementById('pd-scroll-progress');
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      if (!bar) return;
      const top = window.scrollY || document.documentElement.scrollTop;
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, top / total)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();

    // Pointer spotlight on standalone project cards
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const fine = window.matchMedia?.('(pointer: fine)')?.matches ?? true;
    const cards = [...document.querySelectorAll('.pd-card-spot')];
    const cleanups = [];
    if (!reduced && fine) {
      cards.forEach((card) => {
        const onMove = (event) => {
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          card.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
          card.style.setProperty('--spot-opacity', '1');
        };
        const onLeave = () => card.style.setProperty('--spot-opacity', '0');
        card.addEventListener('pointermove', onMove, { passive: true });
        card.addEventListener('pointerleave', onLeave, { passive: true });
        cleanups.push(() => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
      cleanups.forEach((fn) => fn());
    };
  }, [project.slug]);

  return (
    <div className={`pd-page pd-page--${project.accent}`} id="top">
      <div className="pd-scroll-progress" id="pd-scroll-progress" aria-hidden="true" />

      {/* Sticky Editorial Top Navigation */}
      <header className="pd-header">
        <div className="pd-container pd-header__inner">
          <div className="pd-header__left">
            <a className="pd-back-link" href="../../#work">
              <Icon name="arrowLeft" />
              <span>Quay lại dự án</span>
            </a>
            <span className="pd-header__sep" aria-hidden="true">/</span>
            <a className="pd-brand" href="../../" aria-label="Khanhht - Trang chủ">
              <img src={brandLogo} alt="" width={28} height={28} />
              <span>Khanhht</span>
            </a>
          </div>

          <nav className="pd-header__nav" aria-label="Mục trong trang dự án">
            <a href="#overview">Tổng quan</a>
            <a href="#highlights">Điểm nổi bật</a>
            <a href="#architecture">Kỹ thuật</a>
            <a href="#takeaways">Bài học</a>
          </nav>

          <div className="pd-header__actions">
            {project.githubUrl && (
              <a className="pd-btn pd-btn--ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="github" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl ? (
              <a className="pd-btn pd-btn--primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <span>{project.liveLabel || 'Xem demo'}</span>
                <Icon name="external" />
              </a>
            ) : project.contactCta ? (
              <a className="pd-btn pd-btn--primary" href="../../#contact">
                <span>Liên hệ trao đổi</span>
                <Icon name="arrowRight" />
              </a>
            ) : null}
          </div>
        </div>
      </header>

      <main className="pd-main">
        {/* Hero Header */}
        <section className="pd-hero" id="overview">
          <div className="pd-container">
            <div className="pd-hero__top">
              <span className="pd-eyebrow">
                <i aria-hidden="true" />
                CASE STUDY {project.index} / 05 · {project.eyebrow}
              </span>
              <h1 className="pd-hero__title">
                {project.titlePrefix}
                <span>{project.titleAccent}</span>
              </h1>
              <p className="pd-hero__summary">{project.summary}</p>

              <ul className="pd-meta" aria-label="Thông tin tổng quan dự án">
                <li><Icon name="code" /><span>{project.role}</span></li>
                <li><Icon name="calendar" /><span>{project.year}</span></li>
                <li><Icon name="layers" /><span>{project.stackSummary}</span></li>
              </ul>

              <div className="pd-hero__cta">
                {project.liveUrl && (
                  <a className="pd-btn pd-btn--primary pd-btn--lg" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <Icon name="external" />
                    <span>{project.liveLabel || 'Xem demo'}</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    className={`pd-btn pd-btn--lg ${project.liveUrl ? 'pd-btn--outline' : 'pd-btn--primary'}`}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="github" />
                    <span>Xem mã nguồn GitHub</span>
                  </a>
                )}
                {project.contactCta && (
                  <a className="pd-btn pd-btn--primary pd-btn--lg" href="../../#contact">
                    <Icon name="external" />
                    <span>Trao đổi về dự án</span>
                  </a>
                )}
                <a className="pd-btn pd-btn--ghost pd-btn--lg" href="../../#work">
                  <Icon name="arrowLeft" />
                  <span>Tất cả dự án</span>
                </a>
              </div>
            </div>

            {/* 3 Quick Highlight Metrics */}
            <ul className="pd-stats" aria-label="Điểm nhấn kỹ thuật">
              {project.stats.map((stat) => (
                <li className="pd-stat pd-card-spot" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>

            {/* Browser / App Showcase Frame */}
            <figure className="pd-showcase">
              <div className="pd-showcase__bar" aria-hidden="true">
                <div className="pd-showcase__dots"><i /><i /><i /></div>
                <span>{project.barLabel}</span>
                <Icon name={project.liveUrl ? 'external' : 'github'} />
              </div>
              <div className="pd-showcase__media">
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
        </section>

        {/* 01 Problem & 02 Contributions */}
        <section className="pd-section">
          <div className="pd-container pd-two-col">
            <article className="pd-panel pd-card-spot" aria-labelledby="pd-problem">
              <span className="pd-section-tag" id="pd-problem"><span>01 /</span> BÀI TOÁN</span>
              <h2>Mục tiêu &amp; Thách thức</h2>
              <p>{project.problem}</p>
            </article>
            <article className="pd-panel pd-card-spot" aria-labelledby="pd-role">
              <span className="pd-section-tag" id="pd-role"><span>02 /</span> ĐÓNG GÓP CHÍNH</span>
              <h2>Giải pháp đã triển khai</h2>
              <ul className="pd-bullet-list">
                {project.contributions.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </div>
        </section>

        {/* Optional User Journey / Workflow */}
        {project.journey && (
          <section className="pd-section pd-section--tinted" aria-labelledby="pd-journey-title">
            <div className="pd-container">
              <div className="pd-section-head">
                <span className="pd-section-tag"><span>FLOW /</span> LUỒNG HOẠT ĐỘNG</span>
                <h2 id="pd-journey-title">Hành trình sử dụng &amp; Quy trình xử lý</h2>
              </div>
              <ol className="pd-journey">
                {project.journey.map((step, index) => (
                  <li className="pd-journey__step pd-card-spot" key={step.title}>
                    <div className="pd-journey__top">
                      <span className="pd-journey__icon"><Icon name={step.icon} /></span>
                      <span className="pd-journey__num">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* 03 Highlights / Features */}
        <section className="pd-section" id="highlights" aria-labelledby="pd-highlights-title">
          <div className="pd-container">
            <div className="pd-section-head">
              <span className="pd-section-tag"><span>03 /</span> ĐIỂM NỔI BẬT</span>
              <h2 id="pd-highlights-title">Tính năng &amp; Trải nghiệm sản phẩm</h2>
            </div>

            {project.visualFeatures && (
              <div className="pd-feature-rows">
                {project.visualFeatures.map((feature, index) => (
                  <article
                    className={`pd-feature-row${index % 2 ? ' pd-feature-row--reverse' : ''}`}
                    key={feature.title}
                  >
                    <figure className="pd-feature-row__media">
                      <img
                        src={feature.image}
                        width={feature.width}
                        height={feature.height}
                        alt={feature.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                    <div className="pd-feature-row__copy">
                      <span className="pd-feature-badge"><Icon name={feature.icon} />Tính năng 0{index + 1}</span>
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {project.galleryCards && (
              <div className="pd-gallery-grid">
                {project.galleryCards.map((card) => (
                  <article className="pd-gallery-card pd-card-spot" key={card.title}>
                    <img
                      src={card.image}
                      width={card.width}
                      height={card.height}
                      alt={card.alt}
                      loading="lazy"
                      decoding="async"
                    />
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
                  <article className="pd-highlight-card pd-card-spot" key={item.title}>
                    <span className="pd-highlight-card__num">{String(idx + 1).padStart(2, '0')}</span>
                    <h3><Icon name="check" />{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 04 Tech Stack & Architecture */}
        <section className="pd-section pd-section--tinted" id="architecture" aria-labelledby="pd-arch-title">
          <div className="pd-container">
            <div className="pd-section-head">
              <span className="pd-section-tag"><span>04 /</span> KIẾN TRÚC &amp; CÔNG NGHỆ</span>
              <h2 id="pd-arch-title">Ngăn xếp kỹ thuật thực tế từ mã nguồn</h2>
            </div>
            <div className="pd-tech-grid">
              {project.techColumns.map((col) => (
                <article className="pd-tech-card pd-card-spot" key={col.title}>
                  <h3><Icon name={col.icon} />{col.title}</h3>
                  <ul>
                    {col.items.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 Lessons & Next Steps */}
        <section className="pd-section" id="takeaways" aria-labelledby="pd-takeaways-title">
          <div className="pd-container">
            <div className="pd-section-head">
              <span className="pd-section-tag"><span>05 /</span> TỔNG KẾT</span>
              <h2 id="pd-takeaways-title">Bài học rút ra &amp; Hướng phát triển</h2>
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
          </div>
        </section>

        {/* Prev / Next Standalone Project Switcher */}
        <section className="pd-section pd-pager-section" aria-label="Chuyển sang dự án khác">
          <div className="pd-container">
            <div className="pd-pager">
              {prev && (
                <a className="pd-pager__card pd-card-spot" href={`../${prev.slug}/`}>
                  <span className="pd-pager__dir"><Icon name="arrowLeft" />Dự án trước · {prev.index}</span>
                  <strong>{prev.shortName}</strong>
                  <small>{prev.stackSummary}</small>
                </a>
              )}
              {next && (
                <a className="pd-pager__card pd-pager__card--next pd-card-spot" href={`../${next.slug}/`}>
                  <span className="pd-pager__dir">Dự án tiếp theo · {next.index}<Icon name="arrowRight" /></span>
                  <strong>{next.shortName}</strong>
                  <small>{next.stackSummary}</small>
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer matching main portfolio */}
      <footer className="pd-footer">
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
            <a href="#top">Lên đầu trang ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
