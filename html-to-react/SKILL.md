---
name: html-to-react
description: Convert existing HTML/CSS pages or templates into working React JSX/TSX with visual and behavioral fidelity. Use when migrating HTML to React with Tailwind CSS, CSS Modules, or existing CSS, especially requests to chuyển HTML sang React giữ nguyên giao diện. Choose the implementation around the source rather than redesigning it.
---

# HTML to React — giữ nguyên giao diện

Tạo giao diện React giống bản gốc và hoạt động trong dự án đích. Đánh giá bằng kết quả render và hành vi quan sát được; cấu trúc file, tên class hoặc cách chia component là phương tiện triển khai.

## Nguyên tắc quyết định

- Tuân thủ yêu cầu rõ của người dùng. Trong phạm vi đó, ưu tiên giao diện/hành vi gốc, khả năng tích hợp và bảo trì; chỉ tối ưu cách viết sau khi kết quả đã khớp. Không tự thiết kế lại hoặc áp phong cách UI khác lên nguồn.
- Giữ nội dung, hình ảnh, typography, hình học, responsive và trạng thái tương tác làm chuẩn. Có thể thay DOM, class, CSS, thư viện hoặc ranh giới component khi cần và đã chứng minh đầu ra tương đương; giữ wrapper gốc nếu chưa rõ ảnh hưởng của nó.
- Tự quyết các lựa chọn kỹ thuật có thể đảo ngược dựa trên repo và bằng chứng. Chỉ hỏi khi thiếu nguồn chuẩn, có yêu cầu mâu thuẫn hoặc một giới hạn bắt buộc làm thay đổi kết quả; tiếp tục phần độc lập trong lúc chờ.
- Giữ bản gốc làm mốc đối chiếu riêng. Sửa bản React dựa trên mốc đó; không chỉnh nguồn chuẩn hoặc đổi điều kiện chụp để làm sai khác biến mất.

## 1. Xác định nguồn và dự án đích

- Đọc hướng dẫn repo, `git status`, diff hiện có và cấu hình dự án trước khi sửa. Giữ nguyên công việc ngoài task.
- Tìm HTML, stylesheet theo đúng thứ tự tải, inline style, script, font, icon và ảnh được tham chiếu. Nguồn có thể là file, thư mục template hoặc URL người dùng cung cấp; dùng công cụ đọc URL khi cần.
- Kiểm tra React/framework, JS hay TS, bundler, router, cách tổ chức component và phiên bản công cụ CSS thực tế. Đọc tài liệu cài trong repo hoặc tài liệu chính thức đúng phiên bản khi cần xác nhận API; với Next.js, tuân thủ hướng dẫn phiên bản của repo.
- Nếu chưa có app đích, dựng app React tối thiểu theo yêu cầu và công cụ đang có. Chọn TypeScript khi không có quy ước khác, nêu ngắn giả định. Dùng package manager và lockfile sẵn có.
- Xác định nguồn chuẩn người dùng muốn khớp: HTML local, trang đang chạy hoặc screenshot cụ thể. Khi chúng khác nhau, làm theo nguồn được chỉ định; nếu chưa rõ và khác biệt ảnh hưởng kết quả, nêu mâu thuẫn để chốt. Với URL, kiểm tra asset, stylesheet và trạng thái render thực tế thay vì chỉ dựa vào HTML response.
- Nếu thiếu HTML quyết định việc chuyển đổi, yêu cầu đúng file/URL còn thiếu; tiếp tục kiểm kê phần đã có. Thiếu asset phụ thì tìm trong repo và đường dẫn nguồn trước khi hỏi. Placeholder chỉ là tạm thời và phải được báo rõ. Nếu người dùng cho phép dựng lại từ screenshot, có thể tiếp tục nhưng phân biệt phần quan sát được với phần responsive/hành vi phải suy luận.

Kết thúc bước này khi biết nguồn nào được chuyển, nơi tích hợp, các phụ thuộc ảnh hưởng giao diện và chế độ CSS sẽ dùng.

## 2. Chọn chiến lược theo nguồn, kiểm tra sớm phần khó

Chọn cách ít rủi ro nhất để khớp bản gốc trong các ràng buộc đã biết. Bảng dưới là các lựa chọn theo điều kiện, không phải chuỗi di chuyển bắt buộc; yêu cầu CSS cụ thể của người dùng luôn được ưu tiên:

| Tình huống | Hướng triển khai mặc định |
| --- | --- |
| Người dùng chỉ định Tailwind hoặc CSS Modules | Dùng chế độ được yêu cầu; kiểm tra giới hạn trước khi thay đổi cam kết. |
| CSS nguồn gọn, app đích đã dùng Tailwind | Chuyển sang utility theo giá trị thật; dùng CSS cục bộ cho phần đặc thù khi được phép. |
| Cascade phức tạp, nhiều selector/pseudo-element/animation riêng | Giữ CSS để có bản React khớp trước, sau đó scope bằng Modules hoặc wrapper; chỉ chuyển tiếp sang utility nếu cần. |
| App chưa có quy ước, cần chọn đầu ra | Ưu tiên CSS Modules để giữ declaration và media query; chỉ tạo global style cho phần có phạm vi document. |
| Người dùng chỉ cần “giống bản gốc bằng React” | Có thể giữ CSS đang có hoặc kết hợp cách phù hợp; không tự thêm một cuộc di chuyển CSS không cần thiết. |

Nếu người dùng muốn cả hai phiên bản, tạo đầu ra độc lập và kiểm chứng từng bản. Với yêu cầu utility-only, thử khả năng của phiên bản đang dùng trước; nếu có giới hạn cụ thể, trình bày bằng chứng và phần cần quyết định, không âm thầm bỏ ràng buộc.

Đọc [references/styling.md](references/styling.md) để chuyển theo chế độ đã chọn.

Trước khi chỉnh sửa, khi có trình duyệt:

- Mở bản gốc bằng server phù hợp để asset, font và script tải đúng; tránh dựa riêng vào `file://`.
- Ghi lại screenshot toàn trang và vùng quan trọng ở cùng viewport dự kiến kiểm chứng. Dùng kích thước người dùng chỉ định; nếu chưa có, chọn ví dụ 390, 768 và 1440 CSS px cùng các breakpoint quan trọng tìm được trong nguồn.
- Kiểm kê thứ tự section, chiều rộng container, cột, gap, padding, font/weight/line-height, màu, border, shadow, vị trí sticky/fixed và stacking context.
- Ghi hành vi gốc có thật: menu mở/đóng, tab, accordion, modal, form, carousel, hover/focus, scroll và anchor. Tách lỗi đã tồn tại trong nguồn khỏi sai khác do chuyển đổi.

Khi không có trình duyệt hoặc nguồn không render được, ghi rõ giới hạn; dùng DOM/CSS/assets làm bằng chứng và giữ phần kiểm chứng trực quan ở trạng thái chưa xác nhận.

Với trang phức tạp hoặc chiến lược chưa chắc chắn, chuyển thử một phần đại diện có độ khó cao như hero dùng font riêng, header sticky/menu mobile hoặc grid có breakpoint riêng. Xác nhận reset, đường dẫn asset, CSS scope và ranh giới component trên phần đó trước khi áp dụng rộng. Với fragment đơn giản, chuyển trực tiếp; không dựng quy trình thử riêng không cần thiết.

Nếu cách đã chọn gây lệch khó kiểm soát, có thể chuyển sang CSS Modules, giữ rule nguồn có phạm vi hoặc dùng adapter thư viện trong giới hạn đã cho phép. Chọn lại dựa trên sai khác đo được, không cố tiếp tục một cách chỉ vì đã bắt đầu.

## 3. Chuyển HTML và hành vi sang React

### Chọn cấu trúc component phù hợp dự án

Trước khi tạo file, đọc route/page gần nhất và component tương tự để theo đúng cách dự án tổ chức layout, feature, UI dùng chung, hooks, dữ liệu, import/export và CSS. Với trang nhiều phần hoặc có tương tác, đọc [references/react-components.md](references/react-components.md) để chọn trách nhiệm, props và nơi sở hữu state. Fragment đơn giản có thể giữ một component.

Lập sơ đồ component ngắn trong quá trình làm: mỗi phần cần tách phục vụ trách nhiệm gì, nằm ở đâu theo repo, nhận dữ liệu nào và sở hữu state nào. Chỉ cần đưa ra quyết định đủ để triển khai; không bắt người dùng duyệt các lựa chọn kỹ thuật thông thường hoặc tạo tài liệu kiến trúc riêng.

Có thể tạm dùng một component trang để có bản đối chiếu nhanh. Trước khi bàn giao trang nhiều phần, tổ chức lại theo các trách nhiệm đã xác định: page điều phối, section/feature chứa phần việc riêng, UI lặp nhận dữ liệu phù hợp. Không để trạng thái và nghiệp vụ không liên quan dồn vào page; cũng không chia mỗi thẻ HTML thành một file. Tái dùng component sẵn có khi khớp giao diện và hành vi, giữ nguyên các quan hệ DOM ảnh hưởng layout khi tách.

### Chuyển markup, dữ liệu và tương tác

- Chuyển `class` → `className`, `for` → `htmlFor`, thuộc tính JSX/SVG đúng tên, đóng void element và chuyển comment. Giữ `aria-*`, `data-*`, SVG `viewBox`, `defs`, gradient, clip path và liên kết ID.
- Bảo toàn khoảng trắng có ý nghĩa giữa inline element. Với form, chọn controlled/uncontrolled nhất quán; dùng `defaultValue`/`defaultChecked` khi cần giữ giá trị ban đầu mà chưa có state điều khiển.
- Chuyển inline event handler thành handler React. Với logic đơn giản, dùng state/ref/effect. Với plugin phức tạp đang hoạt động, cân nhắc adapter quản lý lifecycle thay vì viết lại toàn bộ; giới hạn phần DOM plugin sở hữu để tránh xung đột với React, cleanup và kiểm tra mount/unmount lặp. Giữ endpoint và hành vi form/link gốc; báo backend thiếu, không giả lập gửi thành công.
- Dùng key ổn định cho dữ liệu lặp. Bảo đảm ID vẫn duy nhất khi component được render nhiều lần, đồng thời giữ quan hệ label, ARIA và SVG reference.
- Giữ nguyên nội dung, đường dẫn/đích link, font, icon, ảnh, `object-fit`, crop, aspect ratio và thuộc tính ảnh ảnh hưởng kích thước. Tính lại đường dẫn tương đối, kể cả `url(...)` trong CSS sau khi di chuyển file. Ưu tiên asset và thư viện đang có; chỉ thay khi cần tích hợp hoặc có yêu cầu, rồi kiểm chứng kết quả tương đương. Nếu thay thế làm đổi giao diện/hành vi hoặc phá ràng buộc, nêu rõ để người dùng quyết định.
- Chuyển metadata, stylesheet và script cấp document vào cơ chế tương ứng của framework; đặt nội dung trang trong component. Với SSR, chỉ thêm client boundary nơi cần tương tác hoặc browser API; bảo đảm render đầu tiên nhất quán để tránh hydration mismatch.
- Giữ HTML semantic và thao tác bàn phím; bổ sung tên truy cập/focus management khi cần chuyển tương tác sang React, đồng thời kiểm tra ảnh hưởng lên giao diện.

Đầu ra phải là component JSX/TSX thực sự, có import và asset hợp lệ, được nối vào entry/route của app. HTML injection chỉ dành cho vùng nội dung tin cậy có nhu cầu cụ thể. Việc nhúng nguyên trang bằng iframe, ảnh screenshot hoặc một khối HTML injection không đáp ứng yêu cầu chuyển thành React.

## 4. Kiểm chứng và sửa sai khác

- Chạy script lint/typecheck/build phù hợp với repo. Báo riêng lỗi có sẵn, lỗi mới và kiểm tra không thể chạy. Chỉ thêm test hành vi khi có logic đủ ý nghĩa cần bảo vệ.
- Khi có thể render hai bản, đọc [references/visual-fidelity.md](references/visual-fidelity.md) để so sánh có kiểm soát và chẩn đoán sai khác. Dùng browser automation đang có hoặc kiểm tra trực tiếp tùy môi trường; không bắt buộc cài một công cụ mới để bắt đầu.
- Lặp theo bằng chứng: quan sát vùng lệch → đo/computed style → đặt giả thuyết nguyên nhân → sửa nhỏ → so sánh lại. Nếu không cải thiện, kiểm tra lại giả thuyết, phạm vi CSS hoặc chiến lược chuyển đổi; tránh tích lũy override để bù lỗi ở ancestor.
- Kiểm tra breakpoint gốc, ngay trước/sau điểm chuyển layout và một kích thước giữa hai mốc. Nếu app có EN/VI hoặc nội dung dài, kiểm tra các biến thể dùng chung component.
- Xác nhận tiêu đề, nút và nội dung thực sự hiển thị đủ; kiểm tra scroll ngang, tràn chữ, min-width của flex/grid, nội dung bị che bởi sticky/fixed, stacking và overflow. Giữ clipping có chủ ý của bản gốc; không dùng `overflow: hidden` để che sai lệch mới.
- Thử các hành vi đã kiểm kê và focus bàn phím. Kiểm tra console, hydration và request asset lỗi.
- Nếu thay global CSS, reset, token hoặc cấu hình dùng chung, kiểm tra thêm route/component hiện có chịu ảnh hưởng. So sánh lại phần đã khớp sau khi tách component hoặc dọn CSS; giữ rule nguồn cho tới khi mọi consumer đã được chuyển.
- Kiểm tra cấu trúc đầu ra: vị trí/tên file theo dự án, trách nhiệm component rõ, state ở đúng nơi, props/import hợp lệ và không tạo bản sao dư thừa của component sẵn có. Sau khi tách, thử các instance lặp để phát hiện state bị chia sẻ nhầm hoặc ID trùng; đối chiếu lại giao diện trước/sau khi tách.

Hoàn thành khi app render được trong dự án đích, các kiểm tra phù hợp đạt, các vùng/trạng thái quan trọng khớp bản chuẩn và không còn sai khác layout/hành vi do chuyển đổi chưa xử lý. Chỉ chấp nhận sai khác đã được người dùng cho phép hoặc nhiễu render đã xác định; không tự đặt phần trăm “đủ giống”. Khi thiếu công cụ/asset, bàn giao phần đã làm và chỉ rõ tiêu chí chưa xác nhận; build thành công không chứng minh pixel-perfect.

## 5. Bàn giao

Nêu ngắn bằng ngôn ngữ người dùng:

- Component/route đã chuyển, chiến lược CSS và lý do nếu khác quy ước ban đầu.
- Kiểm tra đã chạy, viewport/trạng thái đã đối chiếu và sai khác hoặc phụ thuộc còn lại.
- Các đường dẫn để review hoặc chạy kết quả; thêm commit và trạng thái push nếu quy trình repo yêu cầu.

Tuân thủ quy trình commit/push/deploy đang áp dụng; việc chuyển HTML không tự mở rộng phạm vi sang xuất bản hoặc thay đổi dịch vụ hosting.
