const futurelearnHero = '../../image/futurelearn.webp';
const futurelearnMath = '../../image/case-study/futurelearn-math-dashboard.webp';
const futurelearnEnglish = '../../image/case-study/futurelearn-english-dashboard.webp';
const futurelearnParents = '../../image/case-study/futurelearn-parents-live.webp';
const futurelearnBadges = '../../image/case-study/futurelearn-badges-live.webp';

const learnspaceHero = '../../image/case-study/learnspace-hero-live.webp';
const learnspaceLibrary = '../../image/case-study/learnspace-library-live.webp';
const learnspaceTopics = '../../image/case-study/learnspace-topics-live.webp';
const learnspaceAbout = '../../image/case-study/learnspace-about-live.webp';
const learnspaceSpirit = '../../image/case-study/learnspace-spirit-live.webp';

const dreamtripHero = '../../image/case-study/dreamtrip-hero-live.webp';
const dreamtripDestinations = '../../image/case-study/dreamtrip-destinations-live.webp';
const dreamtripDetail = '../../image/case-study/dreamtrip-detail-live.webp';
const dreamtripTours = '../../image/case-study/dreamtrip-tours-live.webp';
const operationsHero = '../../image/kn1.webp';

const portfolioHero = '../../image/case-study/portfolio-hero-live.webp';
const portfolioProcess = '../../image/case-study/portfolio-process-live.webp';
const portfolioTech = '../../image/case-study/portfolio-tech-live.webp';
const portfolioExperience = '../../image/case-study/portfolio-experience-live.webp';

export const brandLogo = '../../image/logo.webp';

export const PROJECTS = [
  {
    slug: 'futurelearn',
    index: '01',
    eyebrow: 'ACADEMIC · EDTECH WEB APP',
    titlePrefix: 'Học tập vui hơn cùng ',
    titleAccent: 'FutureLearn.',
    shortName: 'FutureLearn',
    year: '2026',
    role: 'Fullstack Developer',
    stackSummary: 'React · TypeScript · Vite · Supabase',
    summary:
      'Nền tảng học tiếng Anh và Toán dành cho trẻ mầm non và tiểu học — kết hợp Landing page giới thiệu chương trình với hệ thống 9 trang Dashboard React + TypeScript đồng hành cùng phụ huynh theo dõi tiến độ học mỗi ngày.',
    barLabel: 'future-learn.khanhht.tech',
    heroImage: futurelearnHero,
    heroWidth: 1881,
    heroHeight: 1160,
    heroAlt: 'Toàn cảnh giao diện FutureLearn với Hành tinh Toán, Đảo tiếng Anh và mục tiêu học tập',
    liveUrl: 'https://future-learn.khanhht.tech',
    liveLabel: 'Xem bản demo',
    githubUrl: 'https://github.com/Khanhht801/future-learn',
    accent: 'blue',
    stats: [
      { value: '9', label: 'HTML Entry Vite độc lập' },
      { value: '7 nhóm', label: 'Trang Dashboard học tập' },
      { value: '60 câu', label: '6 nhiệm vụ chặng Mercury' },
    ],
    problem:
      'Trẻ nhỏ cần giao diện học Toán và tiếng Anh đủ trực quan, có tương tác kéo thả, phát âm chuẩn và phản hồi ngay lập tức; trong khi phụ huynh cần một góc nhìn tổng hợp rõ ràng để theo dõi thói quen và tiến độ học của con mà không phải cài ứng dụng phức tạp.',
    contributions: [
      'Xây dựng toàn bộ Landing page (header, giảng viên, chương trình, đánh giá, tư vấn) và 7 nhóm trang Dashboard: Home, Math, English, Badges, Parents, Vocabulary và Mercury.',
      'Cấu hình Vite build 9 entry HTML riêng biệt kèm khung skeleton nội tuyến (`loading.html` / `loading.css`) hiển thị ngay trước khi JavaScript chạy, loại bỏ độ trễ Suspense.',
      'Phát triển tương tác kéo thả hỗ trợ cả chuột, cảm ứng và bàn phím (`DraggableChoice`), tích hợp phát âm `en-US` qua Web Speech API (`useSpeech`) và dọn timer/observer tự động.',
    ],
    visualFeatures: [
      {
        icon: 'math',
        title: 'Hành tinh Toán & Chặng Mercury',
        text: 'Dashboard hiển thị lộ trình học theo từng chặng với các chủ đề Cộng và trừ, Hình học, thử thách nhanh và 6 nhiệm vụ Mercury (tô hình, nhóm, dãy số, so sánh, sắp xếp kèm gợi ý thông minh).',
        image: futurelearnMath,
        width: 1920,
        height: 1410,
        alt: 'Dashboard Hành tinh Toán với lộ trình học theo chặng, chủ đề Cộng và trừ, Hình học và thử thách nhanh',
      },
      {
        icon: 'book',
        title: 'Đảo tiếng Anh & Từ vựng trực quan',
        text: 'Khám phá từ vựng qua các chủ đề Động vật, Trái cây và Màu sắc tích hợp phát âm chuẩn tiếng Anh (`useSpeech`), hiển thị rõ tiến độ từng chủ đề, từ đã học và mục tiêu hôm nay.',
        image: futurelearnEnglish,
        width: 1920,
        height: 1410,
        alt: 'Dashboard Đảo tiếng Anh với các chủ đề Động vật, Trái cây, Màu sắc, mục tiêu hôm nay và từ vựng đã học',
      },
      {
        icon: 'layers',
        title: 'Góc phụ huynh & Biểu đồ tiến bộ',
        text: 'Trang `/dashboard/parents/` tổng hợp 4 chỉ số quan trọng trong tuần (bài học hoàn thành, độ chính xác, chuỗi ngày học liên tiếp, sao tích lũy), thanh tiến độ theo từng môn và biểu đồ tiến bộ 4 tuần gần đây.',
        image: futurelearnParents,
        width: 1008,
        height: 640,
        alt: 'Ảnh chụp thực tế trang Góc phụ huynh trên future-learn.khanhht.tech với 4 thẻ KPI, tiến độ theo môn và biểu đồ tiến bộ',
      },
      {
        icon: 'spark',
        title: 'Bộ sưu tập Huy hiệu & Động lực mỗi ngày',
        text: 'Trang `/dashboard/badges/` gamify quá trình tự học với 6 huy hiệu 3D trực quan (Chăm chỉ, Siêu từ vựng, Khởi đầu tốt, Kiên trì 7 ngày, Ngôi sao Toán, Nhà thám hiểm), vòng tiến độ mục tiêu ngày và thanh gợi ý huy hiệu gần đạt.',
        image: futurelearnBadges,
        width: 1008,
        height: 640,
        alt: 'Ảnh chụp thực tế trang Huy hiệu nổi bật trên future-learn.khanhht.tech với lưới 6 huy hiệu 3D và vòng mục tiêu hôm nay',
      },
    ],
    techColumns: [
      {
        icon: 'screen',
        title: 'Frontend & Kiến trúc Build',
        items: ['React + TypeScript', 'Vite (9 HTML entries)', 'Inline Skeleton Loading', 'Responsive Layout'],
      },
      {
        icon: 'spark',
        title: 'Tương tác & Accessibility',
        items: ['Web Speech API (en-US)', 'Drag & Drop + Keyboard', 'Accessible Dialog Focus', 'Reduced Motion'],
      },
      {
        icon: 'database',
        title: 'Dữ liệu & Kiểm thử',
        items: ['Supabase JS', 'Vitest + jsdom', 'Testing Library', 'Playwright Cache Check'],
      },
    ],
    lesson:
      'Thiết kế sản phẩm giáo dục cho trẻ nhỏ đòi hỏi sự cân bằng giữa màu sắc sinh động, phản hồi tức thì và kiến trúc tải trang mượt mà để không làm đứt mạch tập trung của trẻ.',
    nextStep:
      'Kết nối biểu mẫu tư vấn trực tiếp với backend tiếp nhận và mở rộng thêm chủ đề học có lưu đồng bộ tiến độ dài hạn cho tài khoản phụ huynh.',
  },
  {
    slug: 'learnspace',
    index: '02',
    eyebrow: 'EDUCATION · LEARNING LIBRARY',
    titlePrefix: 'LearnSpace — ',
    titleAccent: 'Kiến thức dễ tìm, học tập dễ hơn.',
    shortName: 'LearnSpace',
    year: '2026',
    role: 'Fullstack Developer',
    stackSummary: 'React · React Router · Supabase · Vercel',
    summary:
      'Thư viện tài liệu lập trình miễn phí cho người tự học: khám phá danh mục, tìm kiếm tiếng Việt không dấu, lưu đồng bộ theo tài khoản, đọc/tải PDF qua Private Storage với signed URL có thời hạn và quy trình duyệt đóng góp cộng đồng.',
    barLabel: 'learn-space.khanhht.tech',
    heroImage: learnspaceHero,
    heroWidth: 1008,
    heroHeight: 640,
    heroAlt: 'Ảnh chụp thực tế trang chủ LearnSpace trên learn-space.khanhht.tech với khung tìm kiếm nhanh và linh vật chú gà',
    liveUrl: 'https://learn-space.khanhht.tech',
    liveLabel: 'Xem dự án trực tiếp',
    githubUrl: 'https://github.com/Khanhht801/LearnSpace',
    accent: 'crimson',
    stats: [
      { value: '≤ 10 MB', label: 'Đóng góp PDF chờ kiểm duyệt' },
      { value: 'Private', label: 'Supabase Bucket + Signed URL' },
      { value: 'Không dấu', label: 'Tìm kiếm, lọc & phân trang' },
    ],
    problem:
      'Tài liệu học lập trình tiếng Việt thường nằm rải rác trên nhiều nền tảng, thiếu phân loại nhất quán, khó tìm kiếm khi gõ không dấu và dễ thất lạc danh sách đã lưu khi người học đổi thiết bị.',
    contributions: [
      'Xây dựng giao diện SPA bằng React, React Router, Embla Carousel và Lucide Icons; cấu hình `vercel.json` hỗ trợ mở trực tiếp và tải lại mọi route.',
      'Thiết kế luồng dữ liệu với bảng `categories` & `document` trên Supabase: tìm kiếm không dấu, lọc, sắp xếp và phân trang trực tiếp ở phía cơ sở dữ liệu.',
      'Triển khai xác thực email `/auth/confirm`, bảo vệ file bằng Private Storage (chỉ cấp signed URL cho tài khoản đăng nhập với tài liệu đã xuất bản), đồng bộ danh sách lưu và quy trình duyệt bài cộng đồng.',
    ],
    journey: [
      { icon: 'compass', title: 'Khám phá', detail: 'Duyệt danh mục & chủ đề' },
      { icon: 'search', title: 'Tìm kiếm', detail: 'Gõ không dấu, lọc & phân trang' },
      { icon: 'user', title: 'Đăng nhập', detail: 'Xác thực email /auth/confirm' },
      { icon: 'bookmark', title: 'Lưu & đọc', detail: 'Đồng bộ & mở PDF signed URL' },
      { icon: 'share', title: 'Đóng góp', detail: 'Gửi PDF ≤ 10MB chờ duyệt' },
    ],
    galleryCards: [
      {
        icon: 'search',
        title: 'Thư viện tài liệu (/courses)',
        text: 'Tìm kiếm không dấu theo từ khóa, lọc theo chủ đề và sắp xếp mới nhất trực tiếp từ cơ sở dữ liệu Supabase.',
        image: learnspaceLibrary,
        width: 1008,
        height: 539,
        alt: 'Ảnh chụp thực tế trang Thư viện LearnSpace trên learn-space.khanhht.tech/courses',
      },
      {
        icon: 'compass',
        title: 'Khám phá chủ đề (/topics)',
        text: 'Phân nhóm nội dung rõ ràng theo từng môn học và chủ đề để người tự học chọn nhanh điểm bắt đầu phù hợp.',
        image: learnspaceTopics,
        width: 1008,
        height: 539,
        alt: 'Ảnh chụp thực tế trang Khám phá chủ đề LearnSpace trên learn-space.khanhht.tech/topics',
      },
      {
        icon: 'bookmark',
        title: 'Giới thiệu & Lưu học tiếp (/about)',
        text: 'Trình bày thông điệp rõ ràng, dẫn lối khám phá thư viện và đồng bộ danh sách tài liệu đã lưu giữa các thiết bị.',
        image: learnspaceAbout,
        width: 1008,
        height: 539,
        alt: 'Ảnh chụp thực tế trang Giới thiệu LearnSpace trên learn-space.khanhht.tech/about',
      },
    ],
    visualFeatures: [
      {
        icon: 'share',
        title: 'Tinh thần cộng đồng & Quy trình đóng góp minh bạch',
        text: 'Thành viên đăng nhập có thể đóng góp tài liệu PDF tối đa 10 MB và theo dõi trạng thái duyệt; quản trị viên kiểm tra, xuất bản hoặc xử lý báo cáo để giữ kho tri thức luôn gọn gàng, tin cậy.',
        image: learnspaceSpirit,
        width: 1008,
        height: 539,
        alt: 'Ảnh chụp thực tế phân khu Tinh thần LearnSpace trên learn-space.khanhht.tech',
      },
    ],
    techColumns: [
      {
        icon: 'screen',
        title: 'Frontend & Điều hướng',
        items: ['React + Vite', 'React Router DOM', 'Embla Carousel', 'Lucide React', 'Oxlint'],
      },
      {
        icon: 'database',
        title: 'Supabase & PLpgSQL',
        items: ['PostgreSQL (categories/document)', 'Private Storage Bucket', 'Signed URLs có thời hạn', 'Data-side Pagination'],
      },
      {
        icon: 'shield',
        title: 'Xác thực & Kiểm duyệt',
        items: ['Confirm Signup /auth/confirm', 'Ẩn tài liệu nháp khỏi API', 'Duyệt bài & xử lý báo cáo', 'Vercel SPA Rewrite'],
      },
    ],
    lesson:
      'Phân tách rạch ròi tài liệu nháp/xuất bản, thiết lập chính sách truy cập Storage và di chuyển an toàn dữ liệu lưu cục bộ sang tài khoản là bài học thực tế quan trọng nhất của dự án.',
    nextStep:
      'Bổ sung bước quét an toàn tệp PDF tự động, giới hạn chống spam theo tài khoản và chuẩn hóa trọn bộ migration khởi tạo cơ sở dữ liệu.',
  },
  {
    slug: 'dreamtrip',
    index: '03',
    eyebrow: 'TRAVEL · VIETNAM EXPLORER',
    titlePrefix: 'Khám phá Việt Nam cùng ',
    titleAccent: 'DreamTrip.',
    shortName: 'DreamTrip',
    year: '2026',
    role: 'Frontend Developer',
    stackSummary: 'React · TypeScript · Tailwind CSS · Motion',
    summary:
      'Website khám phá du lịch Việt Nam với giao diện giàu hình ảnh, tìm kiếm hành trình không dấu, bộ lọc điểm đến và lịch trình theo ngày. Kết hợp chuyển động mượt, thư viện ảnh và biểu mẫu tư vấn để đưa người xem từ cảm hứng đến kế hoạch chuyến đi.',
    barLabel: 'dreamtrip.khanhht.tech',
    heroImage: dreamtripHero,
    heroWidth: 1220,
    heroHeight: 720,
    heroAlt: 'Ảnh chụp trang chủ DreamTrip với khung cảnh hoa, hồ nước và thanh tìm kiếm hành trình Việt Nam',
    liveUrl: 'https://dreamtrip.khanhht.tech/',
    liveLabel: 'Khám phá DreamTrip',
    githubUrl: 'https://github.com/Khanhht801/DreamTrip',
    accent: 'blue',
    stats: [
      { value: '7', label: 'Điểm đến trong bộ sưu tập' },
      { value: '2–5 ngày', label: 'Lịch trình ngắn & dài ngày' },
      { value: 'Không dấu', label: 'Tìm kiếm hành trình tiếng Việt' },
    ],
    problem:
      'Người lên kế hoạch du lịch cần vừa có cảm hứng từ hình ảnh, vừa dễ so sánh điểm đến, số ngày và nhịp di chuyển. Thông tin hành trình, lưu trú và yêu cầu tư vấn cần được kết nối rõ ràng trong cùng một trải nghiệm.',
    contributions: [
      'Xây dựng giao diện React + TypeScript theo component, sử dụng Tailwind CSS và Lucide Icons cho hệ thống điều hướng, thẻ điểm đến, tab nội dung và biểu mẫu responsive.',
      'Tổ chức dữ liệu hành trình dùng chung trong tours.ts, kết nối tìm kiếm tiếng Việt không dấu, lọc theo thời lượng, chọn tour và lịch trình từng ngày với thư viện ảnh điểm đến.',
      'Kết hợp Motion và Lenis cho chuyển động theo cuộn, hỗ trợ reduced motion; triển khai hộp chi tiết điểm đến, luồng chọn hành trình và biểu mẫu tư vấn có kiểm tra dữ liệu trước khi gửi.',
    ],
    journey: [
      { icon: 'compass', title: 'Khám phá', detail: 'Lấy cảm hứng từ cảnh quan Việt Nam' },
      { icon: 'search', title: 'Tìm kiếm', detail: 'Nhập điểm đến có hoặc không dấu' },
      { icon: 'layers', title: 'Chọn tour', detail: 'Lọc hành trình theo số ngày' },
      { icon: 'calendar', title: 'Xem lịch trình', detail: 'Tìm hiểu các chặng từng ngày' },
      { icon: 'user', title: 'Nhận tư vấn', detail: 'Ghi rõ nhu cầu của nhóm' },
    ],
    galleryCards: [
      {
        icon: 'compass',
        title: 'Bộ sưu tập điểm đến Việt Nam',
        text: 'Khám phá 7 điểm đến qua thẻ ảnh lớn; lọc theo Di sản, Biển và sông nước hoặc Vùng cao để tìm phong cách chuyến đi phù hợp.',
        image: dreamtripDestinations,
        width: 1220,
        height: 720,
        alt: 'Ảnh chụp DreamTrip với bộ lọc điểm đến và cảnh quan Ninh Bình lúc hoàng hôn',
      },
      {
        icon: 'layers',
        title: 'Chi tiết điểm đến',
        text: 'Hộp chi tiết kết hợp ảnh cảnh quan, khu vực, thời lượng gợi ý và lưu ý theo điều kiện thực tế, kèm lối dẫn tìm hiểu tour.',
        image: dreamtripDetail,
        width: 1220,
        height: 720,
        alt: 'Ảnh chụp hộp chi tiết Phú Quốc trên DreamTrip với ảnh bờ biển, mô tả và nút tìm hiểu tour',
      },
      {
        icon: 'search',
        title: 'Tìm kiếm hành trình',
        text: 'Bắt đầu chuyến đi từ thanh tìm kiếm trên trang chủ. Nhập tên điểm đến có hoặc không dấu để tìm hành trình phù hợp và tiếp tục khám phá tour.',
        image: dreamtripHero,
        width: 1220,
        height: 720,
        alt: 'Ảnh chụp trang chủ DreamTrip với thanh tìm kiếm điểm đến trên nền cảnh quan hoa và hồ nước',
      },
    ],
    visualFeatures: [
      {
        icon: 'calendar',
        title: 'Chọn hành trình theo nhịp riêng',
        text: 'Lọc tour ngắn ngày 2–3 ngày hoặc dài ngày 4–5 ngày; xem ảnh, điểm khởi hành, mức vận động và lịch trình từng ngày trước khi gửi yêu cầu tư vấn. Các lịch trình hiện là gợi ý, chưa mở bán.',
        image: dreamtripTours,
        width: 1220,
        height: 720,
        alt: 'Ảnh chụp danh mục tour DreamTrip với bộ lọc thời lượng, danh sách hành trình và ảnh điểm đến',
      },
    ],
    techColumns: [
      {
        icon: 'screen',
        title: 'Giao diện & Công cụ',
        items: ['React 19 + TypeScript', 'Vite', 'Tailwind CSS 4', 'Lucide React'],
      },
      {
        icon: 'spark',
        title: 'Chuyển động & Trải nghiệm',
        items: ['Motion for React', 'Lenis Smooth Scroll', 'Reduced Motion', 'Responsive Tabs & Gallery'],
      },
      {
        icon: 'database',
        title: 'Dữ liệu & Tương tác',
        items: ['Danh mục tour dùng chung', 'Tìm kiếm tiếng Việt không dấu', 'Lọc điểm đến & thời lượng', 'Form tư vấn + Google Apps Script'],
      },
    ],
    lesson:
      'Một website du lịch cần biến hình ảnh đẹp thành thông tin có thể sử dụng: bộ lọc rõ ràng, lịch trình nhất quán và chuyển động vừa đủ để người xem vẫn dễ theo dõi nội dung.',
    nextStep:
      'Bổ sung quản trị nội dung điểm đến, trạng thái tiếp nhận yêu cầu tư vấn ngay trên trang và đo hiệu năng thực tế trên thiết bị di động.',
  },
  {
    slug: 'noi-dung-tuyen-sinh',
    index: '04',
    eyebrow: 'OPERATIONS · MULTI-CHANNEL WEB',
    titlePrefix: 'Website ',
    titleAccent: 'nội dung & tuyển sinh.',
    shortName: 'Nội dung & Tuyển sinh',
    year: '2025 – Nay',
    role: 'Web Content & Operations',
    stackSummary: 'Website CMS · SEO · Canva · AI Tools',
    summary:
      'Vận hành nội dung website và hệ sinh thái kênh truyền thông trực tuyến tại Công ty TNHH MTV Xứ Lạng Education — kết nối thông tin khóa học, thiết kế ấn phẩm truyền thông và hỗ trợ tư vấn học viên.',
    barLabel: 'Xứ Lạng Education · Vận hành Website & Đa kênh',
    heroImage: operationsHero,
    heroWidth: 1000,
    heroHeight: 750,
    heroAlt: 'Không gian làm việc vận hành website nội dung và tuyển sinh tại Xứ Lạng Education',
    contactCta: true,
    accent: 'amber',
    stats: [
      { value: '4 kênh', label: 'Website · Fanpage · Zalo OA · Maps' },
      { value: 'T8/2025', label: 'Vận hành liên tục đến hiện tại' },
      { value: 'Canva + AI', label: 'Quy trình thiết kế ấn phẩm nhanh' },
    ],
    problem:
      'Thông tin khóa học, lịch khai giảng và ấn phẩm truyền thông cần được cập nhật đồng nhất, rõ ràng và kịp thời trên nhiều điểm chạm trực tuyến để phụ huynh và học viên dễ dàng tra cứu, liên hệ tư vấn.',
    contributions: [
      'Cập nhật, biên tập nội dung khóa học và tin tức trên website công ty đảm bảo bố cục sạch, dễ đọc trên di động và tối ưu SEO cơ bản.',
      'Thiết kế, chỉnh sửa hình ảnh và ấn phẩm truyền thông bằng Canva kết hợp các công cụ AI giúp tăng tốc độ sản xuất nội dung.',
      'Đồng bộ thông tin trên Website, Facebook Fanpage, Zalo OA và Google Maps; trực tiếp tư vấn, chăm sóc khách hàng và tổng hợp tài liệu vận hành.',
    ],
    journey: [
      { icon: 'compass', title: 'Tiếp nhận', detail: 'Lịch khóa học & thông điệp' },
      { icon: 'spark', title: 'Thiết kế', detail: 'Ấn phẩm bằng Canva & AI' },
      { icon: 'screen', title: 'Xuất bản Web', detail: 'Biên tập & kiểm tra hiển thị' },
      { icon: 'share', title: 'Đồng bộ kênh', detail: 'Fanpage, Zalo OA, Google Maps' },
      { icon: 'user', title: 'Chăm sóc KH', detail: 'Tư vấn & cải thiện nội dung' },
    ],
    highlights: [
      {
        title: 'Đồng bộ thông tin trên 4 kênh số',
        text: 'Giữ thông tin khóa học, lịch học và hình ảnh nhất quán giữa Website, Fanpage, Zalo OA và Google Maps, giảm sai lệch thông tin khi khách hàng tra cứu.',
      },
      {
        title: 'Sản xuất ấn phẩm trực quan nhanh gọn',
        text: 'Ứng dụng Canva kết hợp các công cụ AI để thiết kế banner, ảnh minh họa bài viết và ấn phẩm tuyển sinh đảm bảo tính thẩm mỹ và đúng tiến độ.',
      },
      {
        title: 'Tối ưu trình bày từ phản hồi thật',
        text: 'Từ các câu hỏi thực tế của phụ huynh và học viên, chủ động điều chỉnh bố cục bài đăng trên website giúp thông tin quan trọng dễ nắm bắt ngay lần đầu.',
      },
    ],
    techColumns: [
      {
        icon: 'screen',
        title: 'Website & Nội dung',
        items: ['Quản trị nội dung Web', 'Biên tập khóa học', 'On-page SEO cơ bản', 'Kiểm tra hiển thị Mobile'],
      },
      {
        icon: 'spark',
        title: 'Thiết kế & Kênh số',
        items: ['Canva Design', 'AI Creative Tools', 'Facebook Fanpage', 'Zalo OA & Google Maps'],
      },
      {
        icon: 'database',
        title: 'Vận hành & Dịch vụ',
        items: ['Tư vấn khách hàng', 'Quản lý tài liệu', 'Nhập liệu & tổng hợp', 'Phối hợp nhóm'],
      },
    ],
    lesson:
      'Trải nghiệm vận hành thực tế giúp tôi nhìn website từ góc độ người dùng cuối và đội ngũ vận hành: sản phẩm tốt phải vừa chuẩn kỹ thuật, vừa dễ cập nhật và truyền tải thông tin rõ ràng.',
    nextStep:
      'Kết hợp kinh nghiệm vận hành nội dung với kỹ năng lập trình Fullstack để xây dựng các công cụ tự động hóa và hệ thống quản trị website hiệu quả hơn.',
  },
  {
    slug: 'portfolio-khanhht',
    index: '05',
    eyebrow: 'PERSONAL · REACT 19 & TECHNICAL SEO',
    titlePrefix: 'Portfolio cá nhân ',
    titleAccent: 'Khanhht.',
    shortName: 'Portfolio Khanhht',
    year: '2026',
    role: 'Designer & Fullstack Developer',
    stackSummary: 'React 19 · Vite 8 · Tailwind · WAAPI',
    summary:
      'Website cá nhân xây dựng theo kiến trúc Multi-Page App bằng React 19, Vite 8 và Tailwind CSS — phong cách Light Editorial tươi sáng, tích hợp prerender HTML tĩnh, Technical SEO JSON-LD, motion tự xây bằng Web Animations API và 10 bộ kiểm thử tự động.',
    barLabel: 'khanhht.tech · github.com/Khanhht801/my-portfolio',
    heroImage: portfolioHero,
    heroWidth: 1008,
    heroHeight: 640,
    heroAlt: 'Ảnh chụp thực tế Hero Portfolio cá nhân Khanhht trên khanhht.tech với nền sáng tươi, badge kính mờ và chân dung',
    liveUrl: 'https://khanhht.tech',
    liveLabel: 'Mở khanhht.tech',
    githubUrl: 'https://github.com/Khanhht801/my-portfolio',
    accent: 'blue',
    stats: [
      { value: '6 trang', label: 'MPA prerender HTML tĩnh' },
      { value: '10 suites', label: 'Kiểm thử tự động Node + JSDOM' },
      { value: 'WAAPI', label: 'Motion mượt & Reduced Motion' },
    ],
    problem:
      'Cần một portfolio cá nhân tải cực nhanh trên static hosting (GitHub Pages), chia sẻ link dự án trực tiếp với SEO hoàn chỉnh, thể hiện rõ gu thẩm mỹ sáng sủa cùng kỷ luật kỹ thuật trong từng chi tiết.',
    contributions: [
      'Thiết kế hệ thống giao diện sáng (Light Editorial) với bộ 3 font tiếng Việt (`Hanken Grotesk`, `Be Vietnam Pro`, `JetBrains Mono`), ảnh WebP đa kích thước (`srcSet`/`sizes`) và trang chi tiết riêng cho từng dự án.',
      'Tự xây dựng thư viện chuyển động gọn nhẹ bằng Web Animations API (`src/motion/`): Work Process scroll-linked SVG, Hero parallax đa tầng, pointer spotlight, magnetic CTA và tạm dừng khi ra khỏi viewport.',
      'Cài đặt pipeline Vite MPA + `prerender.mjs` + `technical-seo.mjs` (canonical, Open Graph, Twitter Card, `ProfilePage`/`Person` JSON-LD, `sitemap.xml`, `robots.txt`, `404.html`) và 10 bộ kiểm thử tự động.',
    ],
    visualFeatures: [
      {
        icon: 'spark',
        title: 'Quy trình làm việc sống động (Scroll-Linked Motion)',
        text: 'Phân khu Quy trình làm việc kết hợp thẻ kính mờ nền sáng, đường bay máy bay giấy tự vẽ theo vị trí cuộn trang và 5 minh họa 3D trực quan cho từng giai đoạn từ Tiếp nhận đến Bàn giao.',
        image: portfolioProcess,
        width: 1008,
        height: 640,
        alt: 'Ảnh chụp thực tế phân khu Quy trình làm việc trên khanhht.tech với thẻ kính mờ, đường bay máy bay giấy và minh họa 3D',
      },
      {
        icon: 'layers',
        title: 'Ngăn xếp công nghệ nền sáng & Dải marquee kính mờ',
        text: 'Hai dải công nghệ chạy ngược chiều trên bề mặt kính sáng tinh gọn, tự dừng khi rê chuột hoặc focus bàn phím, kèm hiệu ứng nảy và hào quang màu thương hiệu cho từng công nghệ.',
        image: portfolioTech,
        width: 1008,
        height: 640,
        alt: 'Ảnh chụp thực tế phân khu Công nghệ sử dụng nền sáng trên khanhht.tech với hai dải icon Frontend và Backend',
      },
      {
        icon: 'calendar',
        title: 'Dòng thời gian kinh nghiệm & học tập có điểm nhấn cuộn',
        text: 'Hành trình từ Cao đẳng Lạng Sơn đến kinh nghiệm quản trị website và dự án FutureLearn được trình bày bằng thẻ ngang gọn gàng, tự động làm sáng cột mốc đang đọc theo tiến trình cuộn.',
        image: portfolioExperience,
        width: 1008,
        height: 640,
        alt: 'Ảnh chụp thực tế phân khu Kinh nghiệm và học tập trên khanhht.tech với trục timeline và thẻ cột mốc',
      },
    ],
    highlights: [
      {
        title: 'Multi-Page Prerender & Technical SEO',
        text: 'Mỗi dự án có URL độc lập `/projects/<slug>/` được prerender thành HTML tĩnh, sinh canonical, Open Graph, JSON-LD có kiểm thử chống thông tin chưa xác thực và tự động `noindex` cho bản preview.',
      },
      {
        title: 'Motion sống động & Có kỷ luật',
        text: 'Chuyển động chỉ dùng thuộc tính GPU (`transform`, `opacity`), tự tạm dừng khi tab ẩn hoặc section ngoài viewport, hỗ trợ đầy đủ bàn phím và tôn trọng `prefers-reduced-motion`.',
      },
      {
        title: 'Kiểm thử hồi quy toàn diện',
        text: '10 bộ test Node + JSDOM kiểm tra đồng bộ cấu trúc, tương tác slider/swipe/marquee, motion lifecycle, smoke deployment và HTTP status / metadata SEO thực tế.',
      },
    ],
    techColumns: [
      {
        icon: 'screen',
        title: 'Frontend & Thiết kế',
        items: ['React 19', 'Tailwind CSS 3', 'Custom Design Tokens', 'Responsive WebP & SVG'],
      },
      {
        icon: 'spark',
        title: 'Motion & Accessibility',
        items: ['Web Animations API', 'Scroll-Linked SVG Route', 'Pointer Parallax & Spotlight', 'WCAG Focus & Reduced Motion'],
      },
      {
        icon: 'database',
        title: 'Build, SEO & Testing',
        items: ['Vite 8 MPA + Prerender', 'Technical SEO & JSON-LD', 'Node Test + JSDOM', 'GitHub Pages Static Deploy'],
      },
    ],
    lesson:
      'Xây dựng chính trang portfolio của mình theo tiêu chuẩn sản phẩm thật — từ kiến trúc đa trang, SEO, tối ưu ảnh đến kiểm thử tự động — giúp mọi nâng cấp đều an toàn và minh bạch.',
    nextStep:
      'Tiếp tục bổ sung các dự án Fullstack mới cùng số liệu đo lường hiệu năng thực tế và ghi chép kỹ thuật chuyên sâu.',
  },
];

export const PROJECTS_BY_SLUG = Object.fromEntries(PROJECTS.map((project) => [project.slug, project]));

export function getProjectNeighbors(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { prev, next };
}
