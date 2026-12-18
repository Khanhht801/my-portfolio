import React, { useEffect, useRef, useState } from 'react';
import FutureLearnCaseStudy from './FutureLearnCaseStudy.jsx';
import LearnSpaceCaseStudy from './LearnSpaceCaseStudy.jsx';
import ProjectCaseStudyModal from './ProjectCaseStudyModal.jsx';
import './case-study.css';

const CASE_TRIGGERS = [
  ['data-open-futurelearn', 'futurelearn'],
  ['data-open-learnspace', 'learnspace'],
  ['data-open-qlsv', 'qlsv'],
  ['data-open-operations', 'operations'],
  ['data-open-portfolio', 'portfolio'],
];

const CASE_SELECTOR = CASE_TRIGGERS.map(([attr]) => `[${attr}]`).join(', ');

export default function Work() {
  const [caseOpen, setCaseOpen] = useState(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const openCase = (event) => {
      const trigger = event.target.closest(CASE_SELECTOR);
      if (!trigger) return;
      const match = CASE_TRIGGERS.find(([attr]) => trigger.hasAttribute(attr));
      if (!match) return;
      const [attr, type] = match;
      triggerRef.current = trigger.closest('[data-project-marquee-clone]')
        ? document.querySelector(`[${attr}]:not([tabindex="-1"])`) : trigger;
      setCaseOpen(type);
    };
    document.addEventListener('click', openCase);
    return () => document.removeEventListener('click', openCase);
  }, []);

  const closeCase = () => {
    setCaseOpen(null);
    triggerRef.current?.focus();
  };
  return (
    <>
{/* ============================================================
     03. COMPACT PROJECT GALLERY
     - Tự động chạy ngang khi section đi vào viewport
     - Pause khi hover/focus card; loop liền mạch bằng một bộ card clone
     - Images are replaceable through each <img src="...">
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
        <p>Các dự án thực tế tôi đã thực hiện, kèm trang chi tiết case study, bản demo và mã nguồn GitHub.</p>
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
                  <button type="button" data-open-futurelearn="" aria-label="Xem case study FutureLearn">Case study</button>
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
                  <button type="button" data-open-learnspace="" aria-label="Xem case study LearnSpace">Case study</button>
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
                  <button type="button" data-open-qlsv="" aria-label="Xem case study Quản lý điểm sinh viên">Case study</button>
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
                  <button type="button" data-open-operations="" aria-label="Xem case study Website nội dung và tuyển sinh">Case study</button>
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
                  <button type="button" data-open-portfolio="" aria-label="Xem case study Portfolio cá nhân Khanhht">Case study</button>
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
{caseOpen === 'futurelearn' && <FutureLearnCaseStudy onClose={closeCase} />}
{caseOpen === 'learnspace' && <LearnSpaceCaseStudy onClose={closeCase} />}
{(caseOpen === 'qlsv' || caseOpen === 'operations' || caseOpen === 'portfolio') && (
  <ProjectCaseStudyModal projectKey={caseOpen} onClose={closeCase} />
)}
    </>
  );
}
