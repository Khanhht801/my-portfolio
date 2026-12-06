import React from 'react';

export default function About() {
  return (
    <>
{/* ============================================================
     04. ABOUT SECTION
     - Editorial composition đồng bộ với hero
     - Click/chạm trực tiếp vào ảnh để xem ảnh kế tiếp; autoplay mỗi 3 giây
     - Selector JS phụ thuộc: [data-autoplay-slider], [data-slide],
 [data-slide-next], [data-dot-index]
============================================================ */}
<section className="about-showcase relative overflow-hidden border-b border-[#E7E5E4]" id="about">
  <div className="about-showcase__orb about-showcase__orb--top" aria-hidden="true" />
  <div className="about-showcase__orb about-showcase__orb--bottom" aria-hidden="true" />
  <span className="about-showcase__index section-corner-index" aria-hidden="true">02</span>
  <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <header className="about-heading reveal-on-scroll is-visible">
      <div className="about-heading__meta">
        <span>ABOUT</span>
        <i aria-hidden="true" />
        <span>GIỚI THIỆU</span>
      </div>
      <h2 className="about-heading__title section-heading-title animate-booted" data-anim="animate__fadeInUp">
        Không chỉ viết code.<br />
        <span>Tôi xây trải nghiệm.</span>
      </h2>
      <p className="about-heading__note">TỪ Ý TƯỞNG<br />ĐẾN SẢN PHẨM</p>
    </header>
    <div className="about-layout">
      {/* Portrait / editorial collage */}
      <div className="about-visual reveal-on-scroll is-visible">
        <div className="about-visual__backdrop" aria-hidden="true" />
        <div className="about-visual__sticker" aria-hidden="true">
          <span>LEARN</span><i /><span>BUILD</span><i /><span>IMPROVE</span>
        </div>
        <div className="about-slider" data-autoplay-slider="" data-autoplay-ms={3000}>
          <div className="about-slider__frame">
            <ul className="about-slider__slides" data-slides="">
              <li className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100" data-slide="">
                <img alt="Hoàng Thanh Khánh - chân dung 01" loading="lazy" width={768} height={1152} className="w-full h-full object-cover object-top block" src="image/optimized/about-a1-768.webp" srcSet="image/optimized/about-a1-480.webp 480w, image/optimized/about-a1-768.webp 768w, image/optimized/about-a1-1024.webp 1024w" sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, (min-width: 480px) 448px, calc(100vw - 32px)" onError={(event) => { event.currentTarget.removeAttribute('srcset'); if (event.currentTarget.getAttribute('src') !== 'image/about/a1.jpg') event.currentTarget.src = 'image/about/a1.jpg'; }} />
              </li>
              <li className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-0" data-slide="">
                <img alt="Hoàng Thanh Khánh - chân dung 02" loading="lazy" width={768} height={1152} className="w-full h-full object-cover object-center block" src="image/optimized/about-a2-768.webp" srcSet="image/optimized/about-a2-480.webp 480w, image/optimized/about-a2-768.webp 768w, image/optimized/about-a2-1024.webp 1024w" sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, (min-width: 480px) 448px, calc(100vw - 32px)" onError={(event) => { event.currentTarget.removeAttribute('srcset'); if (event.currentTarget.getAttribute('src') !== 'image/about/a1.jpg') event.currentTarget.src = 'image/about/a1.jpg'; }} />
              </li>
              <li className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-0" data-slide="">
                <img alt="Hoàng Thanh Khánh - chân dung 03" loading="lazy" width={768} height={1024} className="w-full h-full object-cover object-top block" src="image/optimized/about-a3-768.webp" srcSet="image/optimized/about-a3-480.webp 480w, image/optimized/about-a3-768.webp 768w, image/optimized/about-a3-1024.webp 1024w" sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, (min-width: 480px) 448px, calc(100vw - 32px)" onError={(event) => { event.currentTarget.removeAttribute('srcset'); if (event.currentTarget.getAttribute('src') !== 'image/about/a1.jpg') event.currentTarget.src = 'image/about/a1.jpg'; }} />
              </li>
              <li className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-0" data-slide="">
                <img alt="Hoàng Thanh Khánh - chân dung 04" loading="lazy" width={768} height={1024} className="w-full h-full object-cover object-top block" src="image/optimized/about-a4-768.webp" srcSet="image/optimized/about-a4-480.webp 480w, image/optimized/about-a4-768.webp 768w, image/optimized/about-a4-1024.webp 1024w" sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, (min-width: 480px) 448px, calc(100vw - 32px)" onError={(event) => { event.currentTarget.removeAttribute('srcset'); if (event.currentTarget.getAttribute('src') !== 'image/about/a1.jpg') event.currentTarget.src = 'image/about/a1.jpg'; }} />
              </li>
              <li className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-0" data-slide="">
                <img alt="Hoàng Thanh Khánh - chân dung 05" loading="lazy" width={768} height={1152} className="w-full h-full object-cover object-top block" src="image/optimized/about-a5-768.webp" srcSet="image/optimized/about-a5-480.webp 480w, image/optimized/about-a5-768.webp 768w, image/optimized/about-a5-1024.webp 1024w" sizes="(min-width: 1024px) 480px, (min-width: 768px) 40vw, (min-width: 480px) 448px, calc(100vw - 32px)" onError={(event) => { event.currentTarget.removeAttribute('srcset'); if (event.currentTarget.getAttribute('src') !== 'image/about/a1.jpg') event.currentTarget.src = 'image/about/a1.jpg'; }} />
              </li>
            </ul>
            <button type="button" className="about-slider__next" data-slide-next="" aria-label="Xem ảnh chân dung tiếp theo" />
            <div className="about-slider__caption">
              <span className="about-slider__caption-label">MY JOURNEY</span>
              <span className="about-slider__caption-count">01 — 05</span>
            </div>
          </div>
          <div className="about-slider__dots" data-dots="" role="group" aria-label="Chọn ảnh chân dung">
            <button type="button" aria-pressed="true" data-dot-index={0} className="about-slider__dot bg-[#007BFF]" aria-label="Xem ảnh 1"><span /></button>
            <button type="button" aria-pressed="false" data-dot-index={1} className="about-slider__dot bg-[#E7E5E4]" aria-label="Xem ảnh 2"><span /></button>
            <button type="button" aria-pressed="false" data-dot-index={2} className="about-slider__dot bg-[#E7E5E4]" aria-label="Xem ảnh 3"><span /></button>
            <button type="button" aria-pressed="false" data-dot-index={3} className="about-slider__dot bg-[#E7E5E4]" aria-label="Xem ảnh 4"><span /></button>
            <button type="button" aria-pressed="false" data-dot-index={4} className="about-slider__dot bg-[#E7E5E4]" aria-label="Xem ảnh 5"><span /></button>
          </div>
        </div>
      </div>
      {/* Story / statement */}
      <article className="about-story reveal-on-scroll is-visible">
        <div className="about-story__kicker animate-booted" data-anim="animate__fadeInRight">
          <span>HOÀNG THANH KHÁNH</span>
          <i aria-hidden="true" />
          <span>FULLSTACK DEV</span>
        </div>
        <blockquote className="about-story__quote animate-booted" data-anim="animate__fadeInRight" data-delay="0.08">
          <span>Học điều mới.</span>
          <span className="about-story__quote-accent">Làm điều tốt.</span>
          <span className="about-story__quote-highlight">Tạo điều khác biệt.</span>
        </blockquote>
        <div className="about-story__copy">
          <p>
            Tôi học ngành Tin học ứng dụng tại Trường Cao đẳng Lạng Sơn, tập trung vào phát triển web và cơ sở dữ liệu. Qua các dự án như FutureLearn và hệ thống quản lý sinh viên, tôi thực hành xây dựng ứng dụng web.
          </p>
          <p>
            Công việc tại Xứ Lạng Education cho tôi kinh nghiệm cập nhật nội dung website, thiết kế ấn phẩm và hỗ trợ khách hàng. Bạn có thể xem chi tiết ở phần <a className="underline underline-offset-4" href="#experience">kinh nghiệm và học tập</a>.
          </p>
        </div>
        <ul className="about-values" aria-label="Ba giá trị trong cách tôi làm việc">
          <li><span className="about-values__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></svg></span><strong>Chủ động</strong><small>Tự học và tìm giải pháp</small></li>
          <li><span className="about-values__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></svg></span><strong>Chỉn chu</strong><small>Quan tâm đến chất lượng sản phẩm</small></li>
          <li><span className="about-values__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 9-9m-4 0h4v4"/></svg></span><strong>Thực tế</strong><small>Ưu tiên giải pháp dễ dùng và hiệu quả</small></li>
        </ul>
        <div className="about-story__actions">
          <a className="btn-shimmer about-action about-action--primary group" href="CV - Hoàng Thanh Khánh - Fullstack.pdf?v=1d70854a" target="_blank" rel="noopener noreferrer">
            <span>Xem CV</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M15 3h6v6m0-6L10 14m10-2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            </svg>
          </a>
          <a className="about-action about-action--secondary group" href="#contact">
            <span>Liên hệ trực tiếp</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            </svg>
          </a>
        </div>
      </article>
    </div>
    <div className="about-marquee" aria-hidden="true">
      <span>DESIGN WITH PURPOSE</span><i /><span>CODE WITH CLARITY</span><i /><span>BUILD FOR PEOPLE</span>
    </div>
  </div>
</section>
    </>
  );
}
