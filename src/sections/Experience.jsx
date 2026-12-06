import React from 'react';

export default function Experience() {
  return (
    <>
{/* ============================================================
     05. EXPERIENCE — compact evidence timeline
     - Left: concrete work/learning outcomes
     - Right: contextual image
============================================================ */}
<section className="journey-section relative overflow-hidden border-b border-[#E7E5E4]" id="experience">
  <div className="journey-section__orb journey-section__orb--blue" aria-hidden="true" />
  <span className="journey-section__index section-corner-index" aria-hidden="true">03</span>
  <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <header className="journey-heading reveal-on-scroll is-visible">
      <h2 className="journey-heading__title section-heading-title animate-booted" data-anim="animate__fadeInUp">
        <span>Kinh nghiệm</span>{' '}<span className="journey-heading__accent">&amp; học tập.</span>
      </h2>
    </header>
    <div className="journey-layout">
      <ol className="journey-timeline" aria-label="Các cột mốc kinh nghiệm và học tập">
        {/* 01 · Work */}
        <li className="journey-item journey-item--current reveal-on-scroll is-visible animate-booted" data-anim="animate__fadeInUp" data-delay={0}>
          <time className="journey-item__date" dateTime="2025-08">
            <span>T8</span><strong>2025</strong><small>HIỆN TẠI</small>
          </time>
          <div className="journey-item__rail" aria-hidden="true"><span className="journey-item__node timeline-node-active"><i /></span></div>
          <article className="journey-card">
            <div className="journey-card__topline">
              <span className="journey-card__type"><svg className="journey-card__type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a24 24 0 0 0 18 0m-9 0v3"/></svg>KINH NGHIỆM LÀM VIỆC</span>
              <span className="journey-card__number">01 / 03</span>
            </div>
            <div className="journey-card__heading">
              <h3>Nhân viên Văn phòng &amp; Quản lý <span className="journey-card__title-accent">Website</span></h3>
              <p>Công ty TNHH MTV Xứ Lạng Education</p>
            </div>
            <div className="journey-card__content">
              <div className="journey-card__details">
                <ul className="journey-card__bullets">
                  <li>Quản lý cập nhật nội dung Website và các kênh online của công ty.</li>
                  <li>Thiết kế và chỉnh sửa hình ảnh, ấn phẩm truyền thông bằng Canva và các công cụ AI.</li>
                  <li>Tư vấn, chăm sóc khách hàng, tiếp nhận và hỗ trợ giải đáp nhu cầu của khách hàng.</li>
                  <li>Hỗ trợ công việc vận hành, quản lý tài liệu, nhập liệu và tổng hợp thông tin.</li>
                </ul>
                <ul className="journey-card__tags" aria-label="Kỹ năng sử dụng">
                  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6h14M5 18h14"/></svg>Website</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M14.8 6h-1.7c-1.5 0-2.1.9-2.1 2.3V20m-3-9h7" stroke="white"/></svg>Fanpage</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9l-5 3v-3H3V5a2 2 0 0 1 2-2Z"/><path d="M7 8h7l-7 6h7m3-6v6"/></svg>Zalo OA</li><li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>Google Maps</li>
                </ul>
              </div>
              <figure className="journey-card__media">
                <img src="image/kn1.jpg" alt="Không gian văn phòng đại diện cho công việc quản lý website" width={1000} height={750} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.jpg') event.currentTarget.src = 'image/logo.jpg'; }} />
                <figcaption><span />Website operations</figcaption>
              </figure>
            </div>
          </article>
        </li>
        {/* 02 · Project */}
        <li className="journey-item journey-item--project reveal-on-scroll is-visible animate-booted" data-anim="animate__fadeInUp" data-delay="0.1">
          <time className="journey-item__date" dateTime={2026}>
            <span>NĂM</span><strong>2026</strong><small>DỰ ÁN</small>
          </time>
          <div className="journey-item__rail" aria-hidden="true"><span className="journey-item__node"><i /></span></div>
          <article className="journey-card">
            <div className="journey-card__topline">
              <span className="journey-card__type"><svg className="journey-card__type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="13" rx="2"/><path d="m9 7-3 3 3 3m6-6 3 3-3 3M2 21h20l-2-5H4l-2 5Z"/></svg>DỰ ÁN HỌC THUẬT</span>
              <span className="journey-card__number">02 / 03</span>
            </div>
            <div className="journey-card__heading">
              <h3>FutureLearn</h3>
              <p>Khoa Điện &amp; Công nghệ thông tin · Trường Cao đẳng Lạng Sơn</p>
            </div>
            <div className="journey-card__content">
              <div className="journey-card__details">
                <ul className="journey-card__bullets">
                  <li>Xây dựng nền tảng học tiếng Anh và Toán cho trẻ mầm non, tiểu học.</li>
                  <li>Thiết kế trải nghiệm học tập trực quan và lộ trình học theo từng chặng.</li>
                  <li>Giúp phụ huynh theo dõi tiến độ học tập của con.</li>
                  <li>Tham gia phát triển ứng dụng với vai trò Fullstack Developer.</li>
                </ul>
                <ul className="journey-card__tags" aria-label="Lĩnh vực dự án">
                  <li>Fullstack</li><li>Web Application</li><li>Giáo dục</li>
                </ul>
              </div>
              <figure className="journey-card__media">
                <img src="image/futurelearn.png" alt="Giao diện nền tảng học tập FutureLearn" width={1000} height={750} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.jpg') event.currentTarget.src = 'image/logo.jpg'; }} />
                <figcaption><span />FUTURELEARN</figcaption>
              </figure>
            </div>
          </article>
        </li>
        {/* 03 · Education */}
        <li className="journey-item journey-item--education reveal-on-scroll is-visible animate-booted" data-anim="animate__fadeInUp" data-delay="0.2">
          <time className="journey-item__date" dateTime={2024}>
            <span>T9</span><strong>2024</strong><small>hiện tại</small>
          </time>
          <div className="journey-item__rail" aria-hidden="true"><span className="journey-item__node"><i /></span></div>
          <article className="journey-card">
            <div className="journey-card__topline">
              <span className="journey-card__type"><svg className="journey-card__type-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v8"/></svg>HỌC THUẬT</span>
              <span className="journey-card__number">03 / 03</span>
            </div>
            <div className="journey-card__heading">
              <h3>Chuyên ngành Tin học ứng dụng</h3>
              <p>Trường Cao đẳng Lạng Sơn</p>
            </div>
            <div className="journey-card__content">
              <div className="journey-card__details">
                <ul className="journey-card__bullets">
                  <li>Duy trì GPA <strong>3.7/4.0</strong>, định hướng tốt nghiệp loại Giỏi.</li>
                  <li>Tập trung vào phát triển web, cơ sở dữ liệu và xây dựng ứng dụng thực tế.</li>
                  <li>Nhận Học bổng Khuyến khích Học tập Xuất sắc trong 3 học kỳ liên tiếp.</li>
                </ul>
                <ul className="journey-card__tags" aria-label="Kiến thức chuyên môn">
                  <li>Frontend</li><li>Backend</li><li>Database</li><li>Git</li><li>Web Development</li>
                </ul>
              </div>
              <figure className="journey-card__media">
                <img src="image/kn3.jpg" alt="Sinh viên học tập đại diện cho hành trình học thuật" width={1000} height={750} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.jpg') event.currentTarget.src = 'image/logo.jpg'; }} />
                <figcaption><span />Academic journey</figcaption>
              </figure>
            </div>
          </article>
        </li>
      </ol>
    </div>
    <div className="journey-footer" aria-hidden="true">
      <span>LEARN</span><i /><span>BUILD</span><i /><span>WORK</span><b>KEEP MOVING FORWARD →</b>
    </div>
  </div>
</section>
    </>
  );
}
