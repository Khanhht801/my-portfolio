import React, { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import futurelearnImage from '../../image/futurelearn.webp';
import mathDashboard from '../../image/case-study/futurelearn-math-dashboard.webp';
import englishDashboard from '../../image/case-study/futurelearn-english-dashboard.webp';

function Icon({ name }) {
  const paths = {
    code: <path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 4l-4 16" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18" /></>,
    layers: <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />,
    math: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M8 6h8M8 11h1m6 0h1m-8 4h1m6 0h1m-8 4h1m6 0h1" /></>,
    book: <><path d="M12 5v16M3 3l9 2 9-2v16l-9 2-9-2V3Z" /><path d="m6 7 3 .7m6 0 3-.7" /></>,
    screen: <><rect x="3" y="3" width="18" height="14" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
    server: <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" /></>,
    database: <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0" /></>,
    bulb: <><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4Z" /><path d="M12 1v1M2 9H1m22 0h-1M4 3l1 1m14 0 1-1" /></>,
    external: <path d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />,
    github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
  };
  return <svg className="case-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function SectionTitle({ number, children, id }) {
  return <h3 className="case-dialog__section-title" id={id}><span>{number} /</span> {children}</h3>;
}

function FeatureImage({ src, label }) {
  return <figure className="case-dialog__feature-image">
    <img src={src} width="1920" height="1410" loading="lazy" decoding="async" alt={label} />
  </figure>;
}

export default function FutureLearnCaseStudy({ onClose }) {
  const dialogRef = useRef(null);
  const backdropStart = useRef(false);

  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current.showModal();
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  return createPortal(
    <dialog ref={dialogRef} className="case-dialog" aria-labelledby="case-title" onClose={onClose}
      onPointerDown={(event) => { backdropStart.current = event.target === event.currentTarget; }}
      onClick={(event) => {
        if (event.target === event.currentTarget && (backdropStart.current || event.detail === 0)) event.currentTarget.close();
        backdropStart.current = false;
      }}>
      <div className="case-dialog__surface">
        <header className="case-dialog__top">
          <span>CASE STUDY / FUTURELEARN</span>
          <button className="case-dialog__close" type="button" aria-label="Đóng case study" onClick={() => dialogRef.current.close()}><Icon name="close" /></button>
        </header>
        <div className="case-dialog__content">
          <div className="case-dialog__intro">
            <h2 id="case-title">Học tập vui hơn cùng <span>FutureLearn.</span></h2>
            <p>Nền tảng học tiếng Anh và Toán dành cho trẻ mầm non, tiểu học — kết hợp Landing page giới thiệu trung tâm và hệ thống 9 trang Dashboard React + TypeScript đồng hành cùng phụ huynh theo dõi tiến độ học.</p>
            <ul className="case-dialog__meta" aria-label="Thông tin dự án">
              <li><Icon name="code" />Fullstack Developer</li>
              <li><Icon name="calendar" />2026</li>
              <li><Icon name="layers" />React · TypeScript · Vite · Supabase</li>
            </ul>
          </div>
          <figure className="case-dialog__overview">
            <div className="case-dialog__browser" aria-hidden="true"><i /><i /><i /><span>future-learn.khanhht.tech</span><Icon name="external" /></div>
            <img src={futurelearnImage} width="1881" height="1160" alt="Toàn cảnh giao diện FutureLearn với Hành tinh Toán, Đảo tiếng Anh và mục tiêu học tập" />
          </figure>
          <div className="case-dialog__details">
            <section aria-labelledby="case-problem"><SectionTitle number="01" id="case-problem">Bài toán</SectionTitle><p>Dự án giải quyết hai nhu cầu song song: tạo trải nghiệm học Toán và tiếng Anh trực quan, sinh động cho trẻ nhỏ (kèm phát âm tiếng Anh, kéo thả, thử thách theo chặng), đồng thời cung cấp góc nhìn báo cáo tiến độ rõ ràng cho phụ huynh.</p></section>
            <section aria-labelledby="case-role"><SectionTitle number="02" id="case-role">Đóng góp &amp; Kiến trúc</SectionTitle><ul className="case-dialog__list"><li>Xây dựng toàn bộ Landing page và 7 nhóm trang Dashboard (Home, Math, English, Badges, Parents, Vocabulary, Mercury 6 nhiệm vụ × 10 câu).</li><li>Cấu hình Vite đa entry (9 trang HTML độc lập) kết hợp khung skeleton nội tuyến hiển thị trước khi JS chạy, giảm cảm giác chờ trang.</li><li>Hỗ trợ kéo thả bằng chuột/cảm ứng lẫn bàn phím (<code>DraggableChoice</code>), phát âm <code>en-US</code> qua Web Speech API và dọn observer/timer tự động.</li></ul></section>
          </div>
          <section className="case-dialog__section" aria-labelledby="case-features">
            <SectionTitle number="03" id="case-features">Điểm nổi bật</SectionTitle>
            <div className="case-dialog__feature">
              <FeatureImage src={mathDashboard} label="Dashboard Hành tinh Toán với lộ trình học theo chặng, chủ đề Cộng và trừ, Hình học và thử thách nhanh" />
              <div><h4><Icon name="math" />Hành tinh Toán &amp; Chặng Mercury</h4><p>Dashboard hiển thị lộ trình học theo từng chặng với các chủ đề Cộng và trừ, Hình học, thử thách nhanh và 6 nhiệm vụ tương tác (tô hình, nhóm, dãy số, so sánh, sắp xếp kèm gợi ý).</p></div>
            </div>
            <div className="case-dialog__feature case-dialog__feature--reverse">
              <FeatureImage src={englishDashboard} label="Dashboard Đảo tiếng Anh với các chủ đề Động vật, Trái cây, Màu sắc, mục tiêu hôm nay và từ vựng đã học" />
              <div><h4><Icon name="book" />Đảo tiếng Anh &amp; Góc Phụ huynh</h4><p>Khám phá từ vựng qua các chủ đề Động vật, Trái cây, Màu sắc tích hợp phát âm tiếng Anh (<code>useSpeech</code>), hệ thống huy hiệu (Badges) và trang Parents tổng hợp biểu đồ, số liệu học tập.</p></div>
            </div>
          </section>
          <section className="case-dialog__section" aria-labelledby="case-tech">
            <SectionTitle number="04" id="case-tech">Công nghệ &amp; Kiểm thử từ mã nguồn</SectionTitle>
            <div className="case-dialog__tech-grid">
              <article className="case-dialog__tech">
                <h4><Icon name="screen" />Frontend &amp; Build</h4>
                <ul><li>React</li><li>TypeScript</li><li>Vite (9 HTML entries)</li><li>Inline Skeleton CSS</li><li>Responsive Layout</li></ul>
              </article>
              <article className="case-dialog__tech">
                <h4><Icon name="server" />Tương tác &amp; Accessibility</h4>
                <ul><li>Web Speech API (en-US)</li><li>Drag &amp; Drop + Keyboard</li><li>Focus Trap Dialog</li><li>Reduced Motion</li></ul>
              </article>
              <article className="case-dialog__tech">
                <h4><Icon name="database" />Dữ liệu &amp; Kiểm thử</h4>
                <ul><li>Supabase JS</li><li>Vitest + jsdom</li><li>Testing Library</li><li>Playwright Cache Check</li></ul>
              </article>
            </div>
          </section>
          <section className="case-dialog__section" aria-labelledby="case-lessons">
            <SectionTitle number="05" id="case-lessons">Hướng phát triển</SectionTitle>
            <div className="case-dialog__lesson"><Icon name="bulb" /><p>FutureLearn hiện đã hoàn thiện trải nghiệm đa trang và kiểm thử giao diện; hướng tiếp theo là kết nối biểu mẫu tư vấn trực tiếp với backend tiếp nhận và mở rộng thêm các chủ đề bài học có lưu tiến độ đồng bộ trên tài khoản phụ huynh.</p></div>
          </section>
          <footer className="case-dialog__bottom">
            <a href="https://future-learn.khanhht.tech" target="_blank" rel="noopener noreferrer"><Icon name="external" />Xem demo</a>
            <a className="case-dialog__github-btn" href="https://github.com/Khanhht801/future-learn" target="_blank" rel="noopener noreferrer"><Icon name="github" />Mã nguồn GitHub</a>
            <button type="button" onClick={() => dialogRef.current.close()}>Quay lại dự án</button>
          </footer>
        </div>
      </div>
    </dialog>, document.body
  );
}
