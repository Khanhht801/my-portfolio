# So sánh giao diện và tìm đúng nguyên nhân

Đọc khi có thể render bản gốc và bản React. Dùng khả năng kiểm tra sẵn có; mức độ bằng chứng phải tương ứng với điều đã khẳng định.

## Thiết lập một phép so sánh có ý nghĩa

- Giữ cùng browser engine, viewport rộng/cao, device scale, zoom, theme, locale, dữ liệu, scroll, storage/cookie liên quan và trạng thái UI. Dùng session hoặc origin riêng khi hai bản có thể ảnh hưởng storage/service worker của nhau.
- Chờ đúng trạng thái sẵn sàng: font tải xong, ảnh load/decode và nội dung chính render ổn định. Trang polling hoặc analytics có thể không đạt network idle; chọn dấu hiệu sẵn sàng thực tế thay vì chờ vô hạn.
- Với dữ liệu động, dùng dữ liệu kiểm chứng ổn định cho cả hai bản khi khả thi. So sánh animation tại cùng thời điểm, hoặc dừng animation theo cùng cách ở cả hai bản để đo layout; sau đó vẫn kiểm tra chuyển động thực.
- Giữ screenshot nguồn làm baseline. Lấy ảnh toàn trang để thấy chiều cao/thứ tự section, ảnh từng vùng để đọc typography và ảnh theo viewport để kiểm tra sticky/fixed/lazy loading. Hai ảnh full-page có thể đã khác thời điểm scroll hoặc trạng thái tải.
- Chọn coverage theo rủi ro: desktop/mobile, breakpoint gốc và khoảng giữa chúng, trạng thái mở/đóng có cấu trúc khác, nội dung dài/locale/theme nếu nguồn hỗ trợ. Với nhiều trang, chọn trang đại diện mỗi layout rồi kiểm tra khác biệt riêng; không lấy một trang làm bằng chứng cho toàn bộ.

## Đo trước khi bù CSS

Đối chiếu bounding box và computed style của phần tử lệch cùng ancestor gần nhất đang quyết định layout. Hữu ích nhất thường là `getBoundingClientRect()`, font thực tải, width/min/max-width, box sizing, margin/padding, grid tracks, flex basis/shrink, gap, line-height, position và overflow. Đọc cả rule thắng trong cascade và pseudo-element khi liên quan.

| Dấu hiệu | Giả thuyết cần kiểm tra trước |
| --- | --- |
| Nhiều vùng lệch cùng một khoảng | Container/ancestor, margin body, root font size hoặc reset. |
| Section càng xuống dưới càng lệch nhiều | Sai font/line-height, text wrapping, chiều cao ảnh hoặc spacing lặp. |
| Chữ xuống dòng khác dù font-size giống | Font thực/fallback, weight, letter-spacing, khoảng trắng JSX, available width. |
| Chỉ lệch ở một khoảng rộng màn hình | Breakpoint, thứ tự media query, container query hoặc min-content của flex/grid. |
| Ảnh đúng file nhưng hình trông khác | Aspect ratio, intrinsic size, object-fit/object-position, background-size/position. |
| Menu/modal bị che hoặc đổi vị trí | Portal, stacking context từ transform/opacity, overflow ancestor, scroll lock. |
| Chỉ mất style sau khi tách component | Wrapper mới, selector con/sibling, inheritance hoặc class module đã hash. |
| Dev đúng nhưng production sai | Class Tailwind ghép động, thứ tự CSS, base path asset hoặc style bị loại khỏi build. |
| Hover đúng nhưng click/keyboard sai | Sai state, event bubbling/default action, focus, DOM plugin và React cùng quản lý. |

Sửa nguyên nhân gần nhất đã có bằng chứng, rồi so sánh lại vùng lỗi và các vùng phụ thuộc. Với trang dài bị lệch tích lũy, sửa vị trí sai đầu tiên từ trên xuống trước khi chỉnh các section phía dưới.

Nếu nhiều lần so sánh vẫn cho cùng sai khác, xác nhận lại baseline và font/assets, cô lập cascade hoặc chuyển thử vùng đó về rule CSS gốc để phân biệt lỗi JSX với lỗi dịch CSS. Chỉ giữ thay đổi có tác dụng đã quan sát; dọn override thất bại thay vì chồng thêm offset.

## Dùng ảnh diff đúng mục đích

Overlay/ảnh diff giúp khoanh vùng, không thay thế kiểm tra DOM và hành vi. Phân biệt nhiễu anti-aliasing/subpixel với lệch hình học, thiếu nội dung hoặc sai màu. Nếu dùng metric hoặc tolerance, nêu cách đo và nguyên nhân chọn; không tự suy ra “99% giống” từ một số tổng hợp.

Chỉ mask vùng thật sự biến động ngoài phạm vi task và áp dụng cùng mask cho hai bản. Không mask vùng đang chuyển đổi hoặc tăng tolerance để che hồi quy. Nội dung quan trọng bị cắt, mất tương tác hoặc breakpoint sai vẫn là lỗi dù tổng số pixel khác biệt thấp.

## Bằng chứng bàn giao

Ghi ngắn trong phản hồi hoặc nơi lưu artifact sẵn có, không bắt buộc tạo bộ tài liệu mới:

| Vùng/trạng thái | Điều kiện đối chiếu | Kết quả/bằng chứng |
| --- | --- | --- |
| Hero | Cùng viewport, font đã tải | Khớp cột, crop ảnh và xuống dòng; ảnh trước/sau nếu có. |
| Menu mobile mở | Cùng viewport và scroll | Khớp vị trí; đã thử đóng, chọn link và bàn phím. |
| Form | Cùng dữ liệu và trạng thái validation | Đã kiểm tra UI; nêu riêng nếu chưa xác nhận endpoint. |

Ghi điều đã quan sát thực tế. Tách rõ phần khớp, sai khác đã được chấp nhận và phần chưa kiểm chứng do thiếu nguồn/công cụ; không dùng bảng mẫu như kết quả mặc định.
