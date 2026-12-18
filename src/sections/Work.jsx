import React from 'react';

export default function Work() {
  return (
    <>
{/* ============================================================
     03. COMPACT PROJECT GALLERY
     - Tự động chạy ngang khi section đi vào viewport
     - Pause khi hover/focus card; loop liền mạch bằng một bộ card clone
     - Mỗi dự án liên kết trực tiếp tới trang chi tiết riêng (/projects/<slug>/)
============================================================ */}
<section className="project-gallery" id="work" data-project-marquee="">
  <div className="project-gallery__sticky">
    <span className="section-corner-index" aria-hidden="true">02</span>
    <div className="project-gallery__inner max-w-site mx-auto px-4 sm:px-6">
      <header className="project-gallery__header">
        <div>
          <span className="project-gallery__eyebrow"><i aria-hidden="true" />SELECTED WORK / 05</span>
          <h2 className="section-heading-title">Dự án <span>tiêu biểu.</span></h2>
        </div>
        <p>Các dự án thực tế tôi đã thực hiện, mỗi dự án có trang chi tiết riêng kèm bản demo và mã nguồn GitHub.</p>
      </header>
      <div className="project-gallery__viewport" data-project-viewport="">
        <ul className="project-gallery__track" data-project-track="" aria-label="Danh sách dự án tiêu biểu">
          {/* PROJECT 01 */}
          <li className="project-tile">
            <figure className="project-tile__media">
              <img src="image/futurelearn.webp" alt="Ảnh minh họa dự án FutureLearn" width={1200} height={675} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.webp') event.currentTarget.src = 'image/logo.webp'; }} />
              <span className="project-tile__number" aria-hidden="true">01</span>
              <div className="project-tile__badges"><span>ACADEMIC</span><span>2026</span></div>
            </figure>
            <div className="project-tile__body">
              <div className="project-tile__meta"><span>FULLSTACK</span><span>REACT · TYPESCRIPT · SUPABASE</span></div>
              <h3>Future<span className="project-title-accent">Learn</span></h3>
              <p>Nền tảng học tiếng Anh và Toán cho trẻ mầm non, tiểu học, giúp phụ huynh theo dõi tiến độ học tập của con.</p>
              <div className="project-tile__footer">
                <span>Fullstack Developer</span>
                <div className="project-tile__actions">
                  <a className="project-tile__case-link" href="projects/futurelearn/" aria-label="Xem trang chi tiết dự án FutureLearn">Chi tiết</a>
                  <a href="https://future-learn.khanhht.tech" target="_blank" rel="noopener noreferrer" aria-label="Xem dự án FutureLearn">
                    Xem dự án <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </li>
          {/* PROJECT 02 */}
          <li className="project-tile">
            <figure className="project-tile__media">
              <img src="image/learnspace.webp" alt="Giao diện trang chủ LearnSpace với thư viện học tập và linh vật chú gà" width={1200} height={675} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.webp') event.currentTarget.src = 'image/logo.webp'; }} />
              <span className="project-tile__number" aria-hidden="true">02</span>
              <div className="project-tile__badges"><span>EDUCATION</span><span>2026</span></div>
            </figure>
            <div className="project-tile__body">
              <div className="project-tile__meta"><span>WEB APPLICATION</span><span>REACT · SUPABASE</span></div>
              <h3>Learn<span className="project-title-accent">Space</span></h3>
              <p>Không gian khám phá, lưu lại và chia sẻ tài liệu học tập, bắt đầu với kiến thức lập trình.</p>
              <div className="project-tile__footer">
                <span>Fullstack Developer</span>
                <div className="project-tile__actions">
                  <a className="project-tile__case-link" href="projects/learnspace/" aria-label="Xem trang chi tiết dự án LearnSpace">Chi tiết</a>
                  <a href="https://learn-space.khanhht.tech" target="_blank" rel="noopener noreferrer" aria-label="Xem dự án LearnSpace">
                    Xem dự án <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </li>
          {/* PROJECT 03 */}
          <li className="project-tile">
            <figure className="project-tile__media">
              <img src="image/case-study/qlsv-preview.svg" alt="Giao diện ứng dụng Quản lý điểm sinh viên K10TIN bằng Python và PyQt5" width={1200} height={675} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.webp') event.currentTarget.src = 'image/logo.webp'; }} />
              <span className="project-tile__number" aria-hidden="true">03</span>
              <div className="project-tile__badges"><span>DESKTOP APP</span><span>2026</span></div>
            </figure>
            <div className="project-tile__body">
              <div className="project-tile__meta"><span>PYTHON · PYQT5</span><span>SQLITE · EXCEL</span></div>
              <h3>Quản lý điểm <span className="project-title-accent">sinh viên</span></h3>
              <p>Ứng dụng PyQt5 &amp; SQLite quản lý điểm 5 môn, điểm rèn luyện, tìm kiếm không dấu, vẽ biểu đồ và xuất Excel.</p>
              <div className="project-tile__footer">
                <span>Python Developer</span>
                <div className="project-tile__actions">
                  <a className="project-tile__case-link" href="projects/quan-ly-sinh-vien/" aria-label="Xem trang chi tiết dự án Quản lý điểm sinh viên">Chi tiết</a>
                  <a href="https://github.com/Khanhht801/QuanLySinhVien" target="_blank" rel="noopener noreferrer" aria-label="Xem mã nguồn GitHub Quản lý điểm sinh viên">
                    GitHub <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </li>
          {/* PROJECT 04 */}
          <li className="project-tile">
            <figure className="project-tile__media">
              <img src="image/kn1.webp" alt="Không gian làm việc vận hành website nội dung và tuyển sinh" width={1200} height={675} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.webp') event.currentTarget.src = 'image/logo.webp'; }} />
              <span className="project-tile__number" aria-hidden="true">04</span>
              <div className="project-tile__badges"><span>OPERATIONS</span><span>2025</span></div>
            </figure>
            <div className="project-tile__body">
              <div className="project-tile__meta"><span>CMS</span><span>CONTENT · SEO · ANALYTICS</span></div>
              <h3>Website <span className="project-title-accent">nội dung &amp; tuyển sinh</span></h3>
              <p>Quản lý nội dung khóa học, thiết kế ấn phẩm và đồng bộ vận hành các kênh trực tuyến tại Xứ Lạng Education.</p>
              <div className="project-tile__footer">
                <span>Web Content &amp; Operations</span>
                <div className="project-tile__actions">
                  <a className="project-tile__case-link" href="projects/noi-dung-tuyen-sinh/" aria-label="Xem trang chi tiết dự án Website nội dung và tuyển sinh">Chi tiết</a>
                  <a href="#experience" aria-label="Xem thêm trong phần kinh nghiệm">
                    Kinh nghiệm <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </li>
          {/* PROJECT 05 */}
          <li className="project-tile project-tile--blue">
            <figure className="project-tile__media">
              <img src="image/optimized/portfolio-current.webp" alt="Giao diện trang portfolio cá nhân Khanhht" width={1200} height={675} loading="lazy" onError={(event) => { if (event.currentTarget.getAttribute('src') !== 'image/logo.webp') event.currentTarget.src = 'image/logo.webp'; }} />
              <span className="project-tile__number" aria-hidden="true">05</span>
              <div className="project-tile__badges"><span>PERSONAL</span><span>2026</span></div>
            </figure>
            <div className="project-tile__body">
              <div className="project-tile__meta"><span>FRONTEND</span><span>REACT · VITE · TAILWIND</span></div>
              <h3>Portfolio cá nhân Khanhht</h3>
              <p>Website cá nhân bằng React 19, Vite và Tailwind CSS, tích hợp prerender, SEO JSON-LD và kiểm thử tự động.</p>
              <div className="project-tile__footer">
                <span>Designer &amp; Developer</span>
                <div className="project-tile__actions">
                  <a className="project-tile__case-link" href="projects/portfolio-khanhht/" aria-label="Xem trang chi tiết dự án Portfolio cá nhân Khanhht">Chi tiết</a>
                  <a href="https://github.com/Khanhht801/my-portfolio" target="_blank" rel="noopener noreferrer" aria-label="Xem mã nguồn GitHub Portfolio cá nhân">
                    GitHub <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
      <div className="project-gallery__progress" aria-hidden="true">
        <span>TỰ CHẠY · RÊ CHUỘT ĐỂ DỪNG</span>
        <div><i data-project-progress="" /></div>
        <strong><b data-project-current="">01</b> / 05</strong>
      </div>
      <div className="project-gallery__dots" data-project-dots="" role="group" aria-label="Chọn dự án" />
    </div>
  </div>
</section>
    </>
  );
}
