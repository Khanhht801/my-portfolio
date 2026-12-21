# Chia component theo dự án ReactJS

Đọc khi chuyển một trang nhiều phần, UI có state hoặc cần tái dùng. Mục tiêu là code có trách nhiệm rõ và phù hợp repo, đồng thời giữ nguyên kết quả render.

## 1. Tìm quy ước đang có trước khi chọn thư mục

Xem một route/page gần nhất và một feature tương tự: cách tách layout khỏi nội dung, colocate component/CSS, đặt tên file, export, alias, JS/TS, lấy dữ liệu, i18n và state. Dùng quy ước đó; không áp một bộ `pages/components/hooks/services` mới lên repo đã có cách tổ chức riêng.

Tìm component hiện có theo vai trò như header, button, card, accordion hoặc dialog. Tái dùng khi khớp markup, hình học, trạng thái và khả năng truy cập cần thiết. Nếu biến thể hợp lý đã đủ, dùng biến thể; nếu phải sửa component dùng chung làm ảnh hưởng consumer khác, ưu tiên phần riêng có phạm vi trong feature. Hai khối trông giống nhau chưa chắc có cùng trách nhiệm hoặc hành vi.

Với dự án mới, chỉ tạo cấu trúc tối thiểu theo số trang/feature thật. Một landing page có thể colocate component dưới thư mục landing; fragment nhỏ không cần thư mục hooks, data hay UI dùng chung riêng.

## 2. Chọn phần nào đáng tách

| Phần nguồn | Khi nên tách | Trách nhiệm hợp lý |
| --- | --- | --- |
| Page/route | Điểm tích hợp app | Ghép layout/section, dữ liệu cấp trang và điều phối cần thiết. |
| Header/footer/sidebar | Có vai trò layout riêng hoặc dùng nhiều route | Nội dung điều hướng và hành vi thuộc vùng đó; dùng layout hiện có nếu phù hợp. |
| Hero/features/pricing | Section có nội dung, styling hoặc logic riêng đủ rõ | Một phần trang có thể chỉnh mà ít phải hiểu các section khác. |
| Card/item lặp | Cùng cấu trúc và hành vi trên dữ liệu khác nhau | Nhận dữ liệu của một item; danh sách quyết định thứ tự và key. |
| Menu/accordion/form/dialog | Có state, lifecycle hoặc tương tác độc lập | Giữ hành vi và markup liên quan cùng nhau; cung cấp props/event cần thiết. |
| Khối vài thẻ chỉ dùng một lần | Chưa có trách nhiệm độc lập | Giữ inline trong component sở hữu; tách sau nếu nhu cầu xuất hiện. |

Số dòng hoặc số thẻ không tự quyết ranh giới. Một section tĩnh dài có thể vẫn hợp lý; một menu ngắn có lifecycle riêng lại đáng tách. Tránh component trung gian chỉ chuyển tiếp nguyên props và JSX mà không che giấu phần việc nào hữu ích.

Ví dụ sơ đồ cho một landing page có danh sách tính năng và form:

```text
LandingPage                 ghép các phần, nhận dữ liệu cấp trang
├── SiteHeader              điều hướng; giữ state menu mobile cục bộ
├── HeroSection             nội dung hero và CTA
├── FeatureSection          bố cục danh sách, lặp dữ liệu
│   └── FeatureCard         hiển thị một tính năng
├── ContactForm             giá trị nhập, validation và trạng thái gửi
└── SiteFooter              nội dung footer
```

Đây là ví dụ trách nhiệm, không phải cây bắt buộc. Nếu header/footer đã thuộc app layout thì dùng layout đó, tránh render hai lần. Dự án có `features/`, component riêng theo route hoặc cách đặt tên khác thì theo dự án.

## 3. Thiết kế props, dữ liệu và state

- Cho component nhận đúng dữ liệu nó cần, có tên theo vai trò thực tế như `items`, `href`, `onSubmit`. Trong dự án TypeScript, khai báo kiểu theo quy ước sẵn có; giữ JSX khi dự án dùng JavaScript, không tự di chuyển ngôn ngữ cả repo.
- Nội dung lặp cùng cấu trúc có thể dùng mảng dữ liệu và `.map()` với key ổn định. Giữ nguyên thứ tự, nội dung, link và asset. Nội dung chỉ dùng một lần có thể nằm ngay trong section; không biến mọi đoạn HTML thành schema cấu hình.
- Đặt state ở nơi gần nhất sở hữu hành vi. Menu mobile thường thuộc header; validation thuộc form. Chỉ đưa state lên ancestor chung khi nhiều phần cần phối hợp, ví dụ tab và panel dùng chung lựa chọn.
- Chọn controlled/uncontrolled theo cách consumer cần điều khiển; tránh hai bản state cùng đại diện một giá trị. Dữ liệu suy ra từ props/state thì tính từ nguồn đó thay vì sao chép sang state bằng effect.
- Dùng props/event cho phối hợp cục bộ. Chỉ dùng context/store khi có nhu cầu chia sẻ thực tế và phù hợp kiến trúc đang có; không thêm global store cho một trang HTML tĩnh.
- Tách custom hook khi logic state/lifecycle có ý nghĩa độc lập hoặc được dùng lại. Một toggle ngắn không bắt buộc có hook riêng. Hook quản lý hành vi; component giữ markup hiển thị liên quan.
- Giữ props nhỏ và có mục đích. Dùng composition/children khi thật sự có vùng nội dung thay đổi; nếu cần nhiều boolean không liên quan để phục vụ mọi loại section, cân nhắc giữ các component riêng thay vì tạo một component đa năng.

## 4. Giữ layout và CSS khi tách

- Một component React có thể trả về root element sẵn có hoặc Fragment; không bắt buộc thêm `div`. Giữ đúng con trực tiếp của grid/flex, selector `>`, sibling selector, semantic HTML và các quan hệ DOM khác của nguồn.
- Phân biệt nơi sở hữu bố cục bao quanh với UI bên trong. Section/list thường quyết định cột, gap và vị trí item; item quyết định nội dung và hình thức của chính nó. Với thiết kế phụ thuộc khác, giữ quan hệ gốc và làm rõ props/class dùng để phối hợp.
- Colocate style theo quy ước repo. Khi dùng CSS Modules, selector cha không tự tìm được class module của con; đặt rule tại nơi sở hữu hoặc truyền class/layout slot có chủ đích. Tránh để parent phải biết tên class nội bộ của child.
- Kiểm tra mỗi instance có ID, ARIA relation, SVG reference và state riêng khi cần. Một item mở không được vô tình mở tất cả item khác; với accordion chỉ cho mở một item, state phối hợp thuộc ancestor chung.
- Trong app có server/client rendering, giữ các phần tĩnh ở phía phù hợp và đặt client boundary gần tương tác. Tuân thủ quy tắc truyền dữ liệu qua boundary của framework; việc tách một nút/menu không tự biến cả page thành client component.

Sau mỗi đợt tách có ảnh hưởng DOM/CSS/state, kiểm tra lại vùng đó ở viewport và trạng thái đại diện. Đầu ra đạt khi cấu trúc theo repo, mỗi component có trách nhiệm giải thích được, page không ôm các hành vi không liên quan và giao diện/hành vi vẫn khớp bản chuẩn.
