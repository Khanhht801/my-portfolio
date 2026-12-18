import React, { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import qlsvPreview from '../../image/case-study/qlsv-preview.svg';
import operationsImage from '../../image/kn1.webp';
import portfolioImage from '../../image/optimized/portfolio-current.webp';

function Icon({ name }) {
  const paths = {
    code: <path d="m8 8-4 4 4 4m8-8 4 4-4 4M14 4l-4 16" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18" /></>,
    layers: <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />,
    screen: <><rect x="3" y="3" width="18" height="14" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
    server: <><rect x="3" y="3" width="18" height="7" rx="2" /><rect x="3" y="14" width="18" height="7" rx="2" /><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" /></>,
    database: <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0" /></>,
    spark: <path d="M12 3 14.4 9.6 21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" />,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8.5 12.2 2.4 2.4 4.6-5.1" /></>,
    bulb: <><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4Z" /><path d="M12 1v1M2 9H1m22 0h-1M4 3l1 1m14 0 1-1" /></>,
    external: <path d="M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />,
    github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
  };
  return <svg className="case-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const PROJECTS = {
  qlsv: {
    id: 'qlsv-case-title',
    eyebrow: 'CASE STUDY / QUANLYSINHVIEN',
    titlePrefix: 'Quản lý điểm sinh viên ',
    titleAccent: 'K10TIN.',
    summary: 'Ứng dụng desktop Python & PyQt5 sử dụng SQLite để quản lý điểm 5 môn Học kỳ 5, tính điểm trung bình chung theo công thức chuẩn, xếp loại học lực, theo dõi điểm rèn luyện và xuất báo cáo Excel (.xlsx).',
    meta: [
      ['code', 'Python Desktop Developer'],
      ['calendar', '2026'],
      ['layers', 'Python · PyQt5 · SQLite · OpenPyXL'],
    ],
    barLabel: 'github.com/Khanhht801/QuanLySinhVien · k10tin.sqlite3',
    image: qlsvPreview,
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: 'Giao diện tổng quan ứng dụng Quản lý điểm sinh viên K10TIN bằng PyQt5 và SQLite với bảng điểm và biểu đồ xếp loại',
    problem: 'Quản lý điểm lớp theo bảng tính thủ công dễ nhầm công thức trọng số, khó theo dõi sinh viên thiếu điểm thành phần, khó tìm kiếm tiếng Việt không dấu và dễ ghi đè dữ liệu khi thao tác trực tiếp trên từng dòng.',
    contributions: [
      'Thiết kế quy trình bảo vệ dữ liệu: form đăng nhập login.ui, khóa chỉ-đọc khi chọn dòng và chỉ lưu SQLite sau khi xác nhận sửa.',
      'Cài đặt công thức TBC (TX + 2×ĐK + 3×CK)/6 làm tròn nửa lên, xếp loại tự động và tách riêng Điểm rèn luyện (0–100) theo học kỳ.',
      'Hỗ trợ đổi mã sinh viên vẫn giữ liên kết điểm, tìm kiếm không dấu, vẽ biểu đồ tổng hợp, xuất Excel theo bộ lọc và đóng gói .exe Windows.',
    ],
    highlights: [
      {
        title: 'Tính điểm & Xếp loại chuẩn xác',
        text: 'Tự động tính TBC 5 môn Học kỳ 5 (Python, Web nâng cao, AutoCAD, Lắp ráp máy tính, CSKH), đánh dấu rõ "Chưa đủ điểm" khi thiếu môn và giữ nguyên dữ liệu học kỳ cũ.',
      },
      {
        title: 'Biểu đồ & Xuất báo cáo Excel',
        text: 'Tab tổng hợp hiển thị điểm 5 môn, TBC học kỳ, điểm rèn luyện, số lượng và biểu đồ phân bố xếp loại; nút Xuất Excel (.xlsx) xuất đúng các dòng đang lọc.',
      },
      {
        title: 'Kiểm thử tự động & Đóng gói .exe',
        text: 'Có bộ kiểm thử unittest (test_application.py, test_login.py) kiểm tra công thức, giao dịch SQLite, tìm không dấu, xuất Excel; bản .exe tự lưu DB tại %LOCALAPPDATA%\\QLSV.',
      },
    ],
    techColumns: [
      { icon: 'screen', title: 'Giao diện & Đóng gói', items: ['PyQt5 5.15', 'Qt Designer (.ui)', 'SVG Resources (.qrc)', 'Windows .exe Build'] },
      { icon: 'database', title: 'Dữ liệu & Báo cáo', items: ['SQLite3 Transactions', 'OpenPyXL (.xlsx)', 'Tìm kiếm không dấu', 'SQLite Backup/Restore'] },
      { icon: 'server', title: 'Kiến trúc & Kiểm thử', items: ['grading.py / database.py', 'reports.py / dialogs.py', 'Python unittest', 'Data Validation'] },
    ],
    lesson: 'Dự án rèn luyện chặt chẽ tư duy xử lý dữ liệu nghiệp vụ, giao dịch cơ sở dữ liệu an toàn, kiểm thử hồi quy và trải nghiệm thao tác thực tế cho người quản lý lớp.',
    githubUrl: 'https://github.com/Khanhht801/QuanLySinhVien',
  },
  operations: {
    id: 'operations-case-title',
    eyebrow: 'CASE STUDY / WEB CONTENT & OPERATIONS',
    titlePrefix: 'Website ',
    titleAccent: 'nội dung & tuyển sinh.',
    summary: 'Vận hành nội dung website và hệ sinh thái kênh truyền thông trực tuyến tại Công ty TNHH MTV Xứ Lạng Education — kết nối thông tin khóa học, thiết kế ấn phẩm và hỗ trợ tư vấn học viên.',
    meta: [
      ['code', 'Web Content & Operations'],
      ['calendar', 'T8/2025 – Hiện tại'],
      ['layers', 'Website · Fanpage · Zalo OA · Google Maps'],
    ],
    barLabel: 'Xứ Lạng Education · Vận hành đa kênh',
    image: operationsImage,
    imageWidth: 1000,
    imageHeight: 750,
    imageAlt: 'Không gian làm việc vận hành website nội dung và tuyển sinh tại Xứ Lạng Education',
    problem: 'Thông tin khóa học, lịch khai giảng và ấn phẩm truyền thông cần được cập nhật đồng nhất, chính xác và nhanh chóng trên nhiều điểm chạm trực tuyến để phụ huynh và học viên dễ tra cứu, đặt câu hỏi.',
    contributions: [
      'Cập nhật, biên tập nội dung khóa học và tin tức trên website công ty đảm bảo bố cục rõ ràng, dễ đọc và chuẩn SEO cơ bản.',
      'Thiết kế, chỉnh sửa hình ảnh và ấn phẩm truyền thông bằng Canva kết hợp công cụ AI để tối ưu tốc độ sản xuất nội dung.',
      'Đồng bộ thông tin trên Website, Fanpage, Zalo OA và Google Maps; trực tiếp tư vấn, chăm sóc khách hàng và tổng hợp dữ liệu vận hành.',
    ],
    highlights: [
      {
        title: 'Đồng bộ thông tin 4 kênh trực tuyến',
        text: 'Duy trì thông tin khóa học, hình ảnh và lịch hoạt động nhất quán giữa Website, Facebook Fanpage, Zalo OA và hồ sơ địa điểm Google Maps.',
      },
      {
        title: 'Quy trình thiết kế ấn phẩm nhanh gọn',
        text: 'Kết hợp Canva và các công cụ AI để tạo banner, hình minh họa khóa học và bài đăng truyền thông đúng nhận diện, đảm bảo tính thẩm mỹ.',
      },
      {
        title: 'Gắn kết vận hành & trải nghiệm người dùng',
        text: 'Tiếp nhận phản hồi trực tiếp từ khách hàng để điều chỉnh cách trình bày thông tin trên web, giảm câu hỏi lặp lại và tăng độ rõ ràng.',
      },
    ],
    techColumns: [
      { icon: 'screen', title: 'Nội dung & Giao diện', items: ['Quản trị Website', 'Trình bày bài viết', 'On-page SEO cơ bản', 'Kiểm tra hiển thị'] },
      { icon: 'server', title: 'Thiết kế & Kênh số', items: ['Canva Design', 'AI Creative Tools', 'Facebook Fanpage', 'Zalo OA & Google Maps'] },
      { icon: 'database', title: 'Vận hành & Khách hàng', items: ['Tư vấn học viên', 'Tổng hợp dữ liệu', 'Quản lý tài liệu', 'Quy trình cập nhật'] },
    ],
    lesson: 'Kinh nghiệm vận hành thực tế giúp tôi hiểu rõ website không chỉ cần chạy đúng kỹ thuật mà còn phải dễ quản trị nội dung, dễ đọc với khách hàng và phục vụ trực tiếp mục tiêu kinh doanh.',
    contactCta: true,
  },
  portfolio: {
    id: 'portfolio-case-title',
    eyebrow: 'CASE STUDY / MY-PORTFOLIO',
    titlePrefix: 'Portfolio cá nhân ',
    titleAccent: 'Khanhht.',
    summary: 'Website cá nhân xây dựng bằng React 19, Vite 8 và Tailwind CSS — thiết kế theo phong cách Light Editorial, tích hợp prerender HTML tĩnh, Technical SEO chuẩn JSON-LD, motion tự xây bằng Web Animations API và 10 bộ kiểm thử tự động.',
    meta: [
      ['code', 'Designer & Fullstack Developer'],
      ['calendar', '2026'],
      ['layers', 'React 19 · Vite 8 · Tailwind CSS · WAAPI'],
    ],
    barLabel: 'khanhht.tech · github.com/Khanhht801/my-portfolio',
    image: portfolioImage,
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: 'Giao diện trang Portfolio cá nhân Khanhht với bố cục sáng và các điểm nhấn xanh cam',
    problem: 'Cần một portfolio cá nhân tải nhanh trên static hosting (GitHub Pages), chuẩn SEO chia sẻ mạng xã hội, thể hiện rõ năng lực thiết kế giao diện lẫn kỷ luật kỹ thuật và dễ kiểm chứng mã nguồn.',
    contributions: [
      'Xây dựng hệ thống giao diện sáng (Light Editorial) tối ưu responsive, font tiếng Việt (Be Vietnam Pro + Hanken Grotesk + JetBrains Mono) và ảnh WebP đa kích thước (srcSet/sizes).',
      'Tự phát triển lớp motion gọn nhẹ bằng Web Animations API: Work Process scroll-linked route, Hero parallax đa tầng, pointer spotlight, tôn trọng prefers-reduced-motion.',
      'Cài đặt pipeline prerender HTML tĩnh, sinh metadata Open Graph / Twitter Card / JSON-LD (ProfilePage & Person) và viết 10 bài test tự động bằng Node + JSDOM.',
    ],
    highlights: [
      {
        title: 'Hiệu năng & Technical SEO hoàn chỉnh',
        text: 'Prerender toàn bộ markup vào dist/index.html, cấu hình canonical, sitemap.xml, robots.txt, JSON-LD có kiểm thử chống thông tin chưa xác thực và chế độ noindex cho bản preview.',
      },
      {
        title: 'Chuyển động mượt & Có trách nhiệm',
        text: 'Tự động tạm dừng ambient animation khi section ra khỏi viewport hoặc tab ẩn, hỗ trợ bàn phím đầy đủ (Focus management, Escape, Arrow keys) và tuân thủ reduced-motion.',
      },
      {
        title: 'Kiểm thử hồi quy tự động (10 suites)',
        text: 'Kiểm tra tự động cấu trúc section, tương tác modal/slider/swipe, độ phủ marquee, motion lifecycle, smoke deployment và HTTP/SEO thực tế.',
      },
    ],
    techColumns: [
      { icon: 'screen', title: 'Frontend & Styling', items: ['React 19', 'Tailwind CSS 3', 'Custom CSS Tokens', 'Responsive WebP'] },
      { icon: 'server', title: 'Motion & Accessibility', items: ['Web Animations API', 'Scroll-Linked SVG', 'Pointer Parallax & Spotlight', 'WCAG Focus & Reduced Motion'] },
      { icon: 'database', title: 'Build, SEO & Testing', items: ['Vite 8 + Prerender', 'Technical SEO + JSON-LD', 'Node Test + JSDOM', 'GitHub Pages CI'] },
    ],
    lesson: 'Xây dựng chính trang portfolio của mình theo tiêu chuẩn sản phẩm thật — từ tối ưu ảnh, prerender, SEO cho đến bộ kiểm thử tự động — giúp mỗi lần nâng cấp giao diện luôn tự tin và ổn định.',
    githubUrl: 'https://github.com/Khanhht801/my-portfolio',
    demoUrl: 'https://khanhht.tech',
    demoLabel: 'Trang chủ khanhht.tech',
  },
};

export default function ProjectCaseStudyModal({ projectKey, onClose }) {
  const dialogRef = useRef(null);
  const backdropStart = useRef(false);
  const project = PROJECTS[projectKey];

  useLayoutEffect(() => {
    if (!dialogRef.current) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current.showModal();
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  if (!project) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      className="case-dialog case-dialog--vivid"
      aria-labelledby={project.id}
      onClose={onClose}
      onPointerDown={(event) => { backdropStart.current = event.target === event.currentTarget; }}
      onClick={(event) => {
        if (event.target === event.currentTarget && (backdropStart.current || event.detail === 0)) event.currentTarget.close();
        backdropStart.current = false;
      }}
    >
      <div className="case-dialog__surface">
        <header className="case-dialog__top">
          <span>{project.eyebrow}</span>
          <button
            className="case-dialog__close"
            type="button"
            aria-label={`Đóng chi tiết dự án ${project.titlePrefix}${project.titleAccent}`}
            onClick={() => dialogRef.current.close()}
          >
            <Icon name="close" />
          </button>
        </header>

        <div className="case-dialog__content">
          <div className="case-dialog__intro">
            <h2 id={project.id}>
              {project.titlePrefix}<span>{project.titleAccent}</span>
            </h2>
            <p>{project.summary}</p>
            <ul className="case-dialog__meta" aria-label="Thông tin dự án">
              {project.meta.map(([icon, label]) => (
                <li key={label}><Icon name={icon} />{label}</li>
              ))}
            </ul>
          </div>

          <figure className="case-dialog__overview">
            <div className="case-dialog__browser" aria-hidden="true">
              <i /><i /><i />
              <span>{project.barLabel}</span>
              <Icon name={project.githubUrl ? 'github' : 'spark'} />
            </div>
            <img
              src={project.image}
              width={project.imageWidth}
              height={project.imageHeight}
              alt={project.imageAlt}
            />
          </figure>

          <div className="case-dialog__details">
            <section aria-labelledby={`${projectKey}-problem`}>
              <h3 className="case-dialog__section-title" id={`${projectKey}-problem`}><span>01 /</span> Bài toán</h3>
              <p>{project.problem}</p>
            </section>
            <section aria-labelledby={`${projectKey}-role`}>
              <h3 className="case-dialog__section-title" id={`${projectKey}-role`}><span>02 /</span> Đóng góp chính</h3>
              <ul className="case-dialog__list">
                {project.contributions.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <section className="case-dialog__section" aria-labelledby={`${projectKey}-highlights`}>
            <h3 className="case-dialog__section-title" id={`${projectKey}-highlights`}><span>03 /</span> Tính năng &amp; Điểm nổi bật</h3>
            <div className="case-dialog__highlights-grid">
              {project.highlights.map((item, idx) => (
                <article className="case-dialog__highlight-card" key={item.title}>
                  <span className="case-dialog__highlight-index">{String(idx + 1).padStart(2, '0')}</span>
                  <h4><Icon name="check" />{item.title}</h4>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-dialog__section" aria-labelledby={`${projectKey}-tech`}>
            <h3 className="case-dialog__section-title" id={`${projectKey}-tech`}><span>04 /</span> Công nghệ &amp; Quy trình</h3>
            <div className="case-dialog__tech-grid">
              {project.techColumns.map((col) => (
                <article className="case-dialog__tech" key={col.title}>
                  <h4><Icon name={col.icon} />{col.title}</h4>
                  <ul>
                    {col.items.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="case-dialog__section" aria-labelledby={`${projectKey}-lesson`}>
            <h3 className="case-dialog__section-title" id={`${projectKey}-lesson`}><span>05 /</span> Giá trị &amp; Bài học</h3>
            <div className="case-dialog__lesson">
              <Icon name="bulb" />
              <p>{project.lesson}</p>
            </div>
          </section>

          <footer className="case-dialog__bottom">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <Icon name="external" />{project.demoLabel || 'Xem demo'}
              </a>
            )}
            {project.githubUrl && (
              <a
                className={project.demoUrl ? 'case-dialog__github-btn' : undefined}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" />Xem mã nguồn GitHub
              </a>
            )}
            {project.contactCta && (
              <a href="#contact" onClick={() => dialogRef.current.close()}>
                <Icon name="external" />Trao đổi về dự án
              </a>
            )}
            <button type="button" onClick={() => dialogRef.current.close()}>Quay lại dự án</button>
          </footer>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
