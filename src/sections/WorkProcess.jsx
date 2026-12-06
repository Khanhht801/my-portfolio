import React from 'react';
import './work-process.css';

const steps = [
  {
    title: 'Tiếp nhận & Phân tích',
    description: 'Trao đổi mục tiêu, người dùng, phạm vi và thời gian để làm rõ yêu cầu ngay từ đầu.',
    output: 'Brief & kế hoạch tổng quan',
  },
  {
    title: 'Nghiên cứu & Đề xuất',
    description: 'Tìm hiểu nhu cầu sử dụng và yêu cầu kỹ thuật, đề xuất hướng triển khai phù hợp.',
    output: 'Luồng sử dụng & wireframe',
  },
  {
    title: 'Thực thi & Phát triển',
    description: 'Thiết kế giao diện, lập trình và kết nối các chức năng theo định hướng đã thống nhất.',
    output: 'Bản chạy thử đầu tiên',
  },
  {
    title: 'Phản hồi & Tinh chỉnh',
    description: 'Tổng hợp góp ý, kiểm tra các luồng chính và chỉnh sửa để hoàn thiện trải nghiệm.',
    output: 'Phiên bản đã rà soát',
  },
  {
    title: 'Hoàn thiện & Bàn giao',
    description: 'Kiểm tra lần cuối, chuẩn bị mã nguồn, hướng dẫn sử dụng và ghi rõ những giới hạn còn lại.',
    output: 'Sản phẩm & tài liệu bàn giao',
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
  return (
    <section className="work-process" id="work-process" aria-labelledby="work-process-title">
      <div className="work-process__wash" aria-hidden="true" />
      <div className="work-process__inner">
        <header className="work-process__heading">
          <p className="work-process__eyebrow"><ProcessIcon /> WORK PROCESS / 05</p>
          <h2 className="section-heading-title" id="work-process-title">Quy trình <span>làm việc.</span></h2>
          <p>Từ yêu cầu ban đầu đến sản phẩm hoàn chỉnh,<br className="work-process__desktop-break" /> tôi làm việc theo từng bước rõ ràng và linh hoạt.</p>
        </header>

        <ol className="work-process__steps" aria-label="Năm bước từ tiếp nhận yêu cầu đến bàn giao">
          {steps.map((step, index) => (
            <li className={`work-process__step${index === 2 ? ' work-process__step--featured' : ''}`} key={step.title}>
              <span className="work-process__node" aria-hidden="true" />
              <span className="work-process__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div className="work-process__copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <p className="work-process__output"><ProcessIcon type="output" /><span><strong>Đầu ra:</strong> {step.output}</span></p>
              </div>
              <div className="work-process__art" aria-hidden="true">
                <img src="image/work-process/illustrations.webp" alt="" width="2172" height="724" loading="lazy" decoding="async" style={{ '--art-index': index }} />
              </div>
            </li>
          ))}
        </ol>

        <div className="work-process__note">
          <span className="work-process__note-icon"><ProcessIcon type="check" /></span>
          <p>Trao đổi tiến độ và thống nhất phản hồi <strong>theo từng mốc</strong>, để rõ việc đã làm và bước tiếp theo.</p>
          <span className="work-process__note-label" aria-hidden="true">RÕ VIỆC.<br />RÕ TIẾN ĐỘ.</span>
        </div>
      </div>
    </section>
  );
}
