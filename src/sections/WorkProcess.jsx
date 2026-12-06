import React, { useLayoutEffect, useRef } from 'react';
import { initWorkProcessMotion } from './work-process-motion.mjs';
import '../motion/ambient.css';
import './work-process.css';

const steps = [
  {
    title: 'Tiếp nhận & Phân tích',
    description: 'Trao đổi mục tiêu, người dùng, phạm vi và thời gian để làm rõ yêu cầu ngay từ đầu.',
    output: 'Brief & kế hoạch tổng quan',
    focus: ['Xác định việc cần làm và ưu tiên cho phiên bản đầu.', 'Thống nhất phạm vi, các mốc trao đổi và tiêu chí hoàn thành.'],
    caption: 'ĐẦU BÀI RÕ RÀNG',
  },
  {
    title: 'Nghiên cứu & Đề xuất',
    description: 'Tìm hiểu nhu cầu sử dụng và yêu cầu kỹ thuật, đề xuất hướng triển khai phù hợp.',
    output: 'Luồng sử dụng & wireframe',
    focus: ['Phác thảo màn hình và các bước người dùng sẽ đi qua.', 'Cân nhắc giải pháp phù hợp với thời gian và khả năng duy trì.'],
    caption: 'TỪ Ý TƯỞNG ĐẾN HƯỚNG ĐI',
  },
  {
    title: 'Thực thi & Phát triển',
    description: 'Thiết kế giao diện, lập trình và kết nối các chức năng theo định hướng đã thống nhất.',
    output: 'Bản chạy thử đầu tiên',
    focus: ['Chia chức năng thành từng phần nhỏ để triển khai và kiểm tra.', 'Chú ý giao diện responsive, trạng thái dữ liệu và xử lý lỗi.'],
    caption: 'BIẾN Ý TƯỞNG THÀNH SẢN PHẨM',
  },
  {
    title: 'Phản hồi & Tinh chỉnh',
    description: 'Tổng hợp góp ý, kiểm tra các luồng chính và chỉnh sửa để hoàn thiện trải nghiệm.',
    output: 'Phiên bản đã rà soát',
    focus: ['Đối chiếu bản chạy thử với yêu cầu và tổng hợp góp ý.', 'Thử các tình huống lỗi, thao tác bàn phím và màn hình nhỏ.'],
    caption: 'THỬ LẠI. HIỂU HƠN. LÀM TỐT HƠN.',
  },
  {
    title: 'Hoàn thiện & Bàn giao',
    description: 'Kiểm tra lần cuối, chuẩn bị mã nguồn, hướng dẫn sử dụng và ghi rõ những giới hạn còn lại.',
    output: 'Sản phẩm & tài liệu bàn giao',
    focus: ['Hướng dẫn cách chạy, cập nhật và sử dụng các phần chính.', 'Ghi lại phần đã hoàn thành và những điểm cần tiếp tục theo dõi.'],
    caption: 'SẴN SÀNG CHO BƯỚC TIẾP THEO',
  },
];

function ProcessIcon({ type = 'layers' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === 'layers' ? <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />
        : type === 'check' ? <><rect x="4" y="5" width="16" height="16" rx="3" /><path d="M8 3v4m8-4v4m-8 7 3 3 5-6" /></>
          : <><rect x="5" y="5" width="14" height="16" rx="2" /><path d="M9 3h6v5H9zM9 13h6m-6 4h4" /></>}
    </svg>
  );
}

export default function WorkProcess() {
  const sectionRef = useRef(null);
  useLayoutEffect(() => initWorkProcessMotion(sectionRef.current), []);
  return (
    <section ref={sectionRef} className="work-process" id="work-process" aria-labelledby="work-process-title">
      <div className="work-process__wash" aria-hidden="true" />
      <div className="work-process__ambience" aria-hidden="true">
        <i className="fx-orb work-process__orb work-process__orb--one" />
        <i className="fx-orb work-process__orb work-process__orb--two" />
        <i className="fx-orb work-process__orb work-process__orb--three" />
        <svg className="fx-wave work-process__waves" viewBox="0 0 1200 1800" preserveAspectRatio="none"><path d="M-100 60C650 300-300 540 300 850S1400 1200 800 1800" /><path d="M-140 95C610 335-340 575 260 885S1360 1235 760 1835" /></svg>
        <i className="fx-spark work-process__spark work-process__spark--one" />
        <i className="fx-spark work-process__spark work-process__spark--two" />
      </div>
      <div className="work-process__inner">
        <header className="work-process__heading">
          <p className="work-process__eyebrow"><ProcessIcon /> WORK PROCESS / 05</p>
          <h2 className="section-heading-title" id="work-process-title">Quy trình <span>làm việc.</span></h2>
          <p>Từ yêu cầu ban đầu đến sản phẩm hoàn chỉnh, tôi làm việc theo từng bước rõ ràng và linh hoạt.</p>
        </header>

        <div className="work-process__stage">
          <svg className="work-process__route" aria-hidden="true" preserveAspectRatio="none">
            <path className="work-process__route-track" />
            <path className="work-process__route-draw" />
          </svg>
          <span className="work-process__plane" aria-hidden="true">
            <svg viewBox="0 0 48 48"><path d="M4 22 44 5 29 44l-8-16Z" fill="#ffad28" /><path d="m4 22 17 6L44 5Z" fill="#ffd477" /><path d="m21 28 8 16 1-25L44 5Z" fill="#ff8a00" /><path d="m21 28 9-9L44 5" fill="none" stroke="#fff1c9" strokeWidth="1.5" /></svg>
          </span>
          <ol className="work-process__steps" aria-label="Năm bước từ tiếp nhận yêu cầu đến bàn giao">
          {steps.map((step, index) => (
            <li id={`process-step-${index + 1}`} tabIndex={-1} data-fx-reveal className={`work-process__step${index === 2 ? ' work-process__step--featured' : ''}`} key={step.title}>
              <span className="work-process__node" aria-hidden="true" />
              <div className="work-process__card-motion">
              <article className="work-process__surface" aria-labelledby={`process-title-${index + 1}`}>
              <span className="work-process__sweep-window" aria-hidden="true"><span className="work-process__sweep" /></span>
              <span className="work-process__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div className="work-process__copy">
                <p className="work-process__chapter" aria-hidden="true">{['DISCOVER', 'EXPLORE', 'CREATE', 'REFINE', 'DELIVER'][index]} / 0{index + 1}</p>
                <h3 id={`process-title-${index + 1}`}>{step.title}</h3>
                <p>{step.description}</p>
                <ul className="work-process__checks">
                  {step.focus.map(item => <li key={item}>{item}</li>)}
                </ul>
                <p className="work-process__output"><ProcessIcon type="output" /><span><strong>Đầu ra:</strong> {step.output}</span></p>
              </div>
              <div className="work-process__art-drift" aria-hidden="true">
                <svg className="work-process__scene-lines" viewBox="0 0 320 320" fill="none">
                  <circle cx="160" cy="160" r="130" />
                  <circle cx="160" cy="160" r="106" strokeDasharray="3 9" />
                  <path d="M18 100V58h42M260 262h42v-42M139 22h42M139 298h42" />
                  <circle cx="48" cy="92" r="5" className="work-process__scene-dot" />
                  <circle cx="277" cy="229" r="7" className="work-process__scene-dot" />
                </svg>
                <div className="work-process__art">
                  <div className="fx-float work-process__art-float">
                    <div className="work-process__sprite"><img src="image/work-process/illustrations.webp" alt="" width="2172" height="724" loading="lazy" decoding="async" style={{ '--art-index': index }} /></div>
                    <span className="work-process__art-orbit" />
                  </div>
                </div>
                <p className="work-process__scene-caption">{step.caption}</p>
              </div>
              </article>
              </div>
            </li>
          ))}
          </ol>
        </div>

        <aside className="work-process__note" aria-labelledby="process-final-note-title">
          <div className="work-process__note-copy">
            <p className="work-process__note-kicker"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 2h2v2c4-3 7 3 12 0v11c-5 3-8-3-12 0v7H5Z" /></svg> FINAL NOTE<span aria-hidden="true" /></p>
            <h3 id="process-final-note-title">Rõ việc. <span>Rõ tiến độ.</span> <em>Rõ kết quả.</em></h3>
            <p className="work-process__note-description">Tôi ưu tiên trao đổi theo từng mốc, cập nhật rõ phần đã hoàn thành và những bước tiếp theo để quá trình làm việc luôn minh bạch, dễ theo dõi và đúng định hướng.</p>
            <p className="work-process__note-takeaway"><ProcessIcon type="check" /><strong>Mỗi giai đoạn đều có đầu ra rõ ràng.</strong></p>
          </div>
          <div className="work-process__note-visual" aria-hidden="true">
            <div className="work-process__note-illustration"><img src="image/work-process/final-note.webp" alt="" width="1254" height="1254" loading="lazy" decoding="async" /></div>
            <span className="work-process__note-label">RÕ VIỆC.<br />RÕ TIẾN ĐỘ.<br />RÕ KẾT QUẢ.</span>
          </div>
          <svg className="work-process__note-flight" viewBox="0 0 440 160" fill="none" aria-hidden="true"><path d="M8 149C95 75 219 166 325 67" stroke="#f8a21b" strokeWidth="1.5" strokeDasharray="7 7" /><circle cx="8" cy="149" r="5" fill="#ffba3b" /><path d="m318 58 57-24-23 57-9-27Z" fill="#ffad28" /><path d="m318 58 25 6 32-30Z" fill="#ffd477" /><path d="m343 64 9 27 3-39 20-18Z" fill="#ff8a00" /></svg>
        </aside>
      </div>
    </section>
  );
}
