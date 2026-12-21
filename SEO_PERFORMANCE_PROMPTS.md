# Bộ prompt cải thiện SEO, performance và OG images

Mỗi mục là một prompt riêng có thể sao chép vào AI Agent đang mở dự án. Không cần điền danh sách URL: agent tự tìm routes, navigation, sitemap và dữ liệu nội dung. Với website lớn, agent chọn mẫu đại diện và báo rõ phạm vi.

Các prompt dưới đây là tài liệu thực hành, chưa phải kết quả audit website hiện tại. Dùng prompt 1 để kiểm tra, chọn prompt tương ứng để sửa, rồi dùng prompt 9 để nghiệm thu.

## 1. Kiểm tra SEO tổng thể trước khi sửa

**Ý nghĩa:** Giúp xác định vấn đề SEO và bằng chứng trước khi chỉnh sửa, từ đó ưu tiên xử lý đúng nguyên nhân.

```text
Bạn là Technical SEO reviewer. Hãy kiểm tra website trong repository hiện tại.

Đọc AGENTS.md và hướng dẫn dự án, xác định framework và phiên bản.
Tự tìm danh sách trang từ routes, navigation, sitemap và dữ liệu nội dung.
Với route động, dùng slug có thật trong dữ liệu; không tự tạo slug.
Đọc cấu hình thương hiệu và domain, không yêu cầu tôi nhập lại thông tin có sẵn.
Nếu nhiều trang, chọn mẫu đại diện từng loại và ghi rõ phạm vi.
Chưa chỉnh sửa code.

Kiểm tra:
- Title, meta description và canonical từng trang.
- Cấu trúc heading và semantic HTML.
- Nội dung chính và liên kết nội bộ.
- Robots, sitemap và HTTP status, gồm một URL không tồn tại.
- Open Graph, Twitter Cards và OG images.
- Những vấn đề performance có thể ảnh hưởng trải nghiệm.

Trả bảng:
Vấn đề | URL/file | Bằng chứng | Ảnh hưởng | Ưu tiên | Cách sửa.

Phân biệt lỗi đã xác minh với nghi vấn cần kiểm tra thêm.
Không tự tạo số đo hoặc cam kết thứ hạng Google.
Nếu không kiểm tra được response thực tế, ghi rõ giới hạn.
```

## 2. Cải thiện title và meta description từng trang

**Ý nghĩa:** Giúp mỗi trang thể hiện rõ chủ đề và có metadata phù hợp nội dung. Không xem một giới hạn ký tự là điều kiện bảo đảm hiển thị đầy đủ.

```text
Hãy rà soát và cải thiện title, meta description của website hiện tại.

Đọc hướng dẫn dự án và tài liệu đúng phiên bản framework trước khi sửa.
Tự khám phá các trang từ routes, navigation, sitemap và dữ liệu có thật.
Đọc cấu hình thương hiệu và hệ thống metadata hiện có.

Với từng trang:
1. Đọc nội dung để xác định chủ đề và nhu cầu người tìm kiếm.
2. Viết title rõ ràng, khác biệt giữa các trang.
3. Viết description cụ thể, đúng nội dung và dễ hiểu.
4. Dùng tên thương hiệu theo cấu hình chung.
5. Tránh nhồi từ khóa và lời quảng cáo không có căn cứ.

Triển khai bằng cơ chế metadata của framework, tái sử dụng helper hiện có.
Không tạo metadata chồng chéo hoặc lặp tên thương hiệu.
Kiểm tra kết quả được render và chạy kiểm tra theo hướng dẫn dự án.
Báo cáo URL, metadata trước/sau và phần chưa xác minh.
Không thay đổi trạng thái index hoặc domain ngoài phạm vi nhiệm vụ.
```

## 3. Cải thiện nội dung theo nhu cầu tìm kiếm

**Ý nghĩa:** Giúp nội dung trả lời đúng câu hỏi của khách hàng và đáp ứng nhu cầu tìm kiếm, sử dụng thông tin đã được xác minh.

```text
Hãy đánh giá và cải thiện nội dung website trong repository hiện tại.

Đọc hướng dẫn dự án và cấu hình thương hiệu.
Tự khám phá các trang nội dung chính từ routes và navigation.
Từ nội dung có thật, đề xuất nhu cầu tìm kiếm mà mỗi trang đang phục vụ.
Ghi rõ đây là suy luận từ nội dung, không phải dữ liệu nghiên cứu từ khóa.

Với từng trang, chỉ ra:
- Trang đã trả lời được những câu hỏi nào.
- Thông tin quan trọng còn thiếu.
- Đoạn trùng lặp, mơ hồ hoặc nhồi từ khóa.
- Cơ hội bổ sung giải thích và liên kết nội bộ hữu ích.

Chỉnh sửa các đoạn có đủ dữ liệu, giữ giọng văn của thương hiệu.
Không tự sáng tác giá, chất liệu, nguồn gốc, chứng nhận hoặc chính sách.
Đưa thông tin còn thiếu vào báo cáo cần xác nhận, không tự đăng lên web.
Không tự tạo trang mới hoặc thay đổi URL trong nhiệm vụ này.

Chạy kiểm tra phù hợp theo hướng dẫn dự án.
Báo cáo nội dung trước/sau, lý do sửa và thông tin cần bổ sung.
```

## 4. Sửa cấu trúc heading và semantic HTML

**Ý nghĩa:** Làm cấu trúc trang dễ hiểu hơn cho người đọc, công nghệ hỗ trợ và máy tìm kiếm.

```text
Hãy kiểm tra và sửa cấu trúc HTML của website hiện tại.

Đọc hướng dẫn dự án, quy chuẩn style và component liên quan trước khi sửa.
Tự khám phá các trang; nếu nhiều trang, chọn mẫu từng loại layout.

Rà soát:
- Nội dung chính có nằm trong main không.
- H1 có thể hiện rõ chủ đề trang không.
- H2/H3 có phản ánh phân cấp nội dung không.
- Navigation có cấu trúc dễ hiểu không.
- Liên kết điều hướng có dùng a và hành động có dùng button không.
- Ảnh nội dung và ảnh trang trí có alt phù hợp không.

Sửa những vấn đề đã xác minh, giữ giao diện và chức năng hiện có.
Không đổi heading chỉ để thay kích thước chữ.
Ưu tiên HTML chuẩn; chỉ thêm ARIA khi cần.

Chạy kiểm tra theo hướng dẫn dự án.
Kiểm tra lại bàn phím, focus và responsive khi có ảnh hưởng.
Báo cáo URL/file đã sửa và bằng chứng kiểm tra.
```

## 5. Kiểm tra canonical, sitemap, robots và 404

**Ý nghĩa:** Kiểm tra URL đại diện, khả năng khám phá trang và chỉ dẫn crawling/indexing. Trang hiển thị thông báo không tìm thấy vẫn cần được kiểm tra HTTP status.

```text
Hãy kiểm tra và sửa technical SEO của website hiện tại.

Đọc hướng dẫn dự án và tài liệu đúng phiên bản framework.
Tự khám phá routes, sitemap, navigation, domain và cấu hình indexability.
Với routes động, chỉ dùng URL có dữ liệu thực tế.

Yêu cầu:
- Mỗi trang có canonical đúng URL đại diện.
- Không để mọi trang cùng canonical về trang chủ.
- Sitemap chỉ chứa URL canonical muốn được lập chỉ mục.
- Không đưa URL lỗi, chuyển hướng hoặc noindex vào sitemap.
- Robots.txt và robots meta phù hợp môi trường.
- Phân biệt chặn crawling với yêu cầu noindex;
  không dùng robots.txt để khai báo noindex.
- URL không tồn tại phải trả HTTP 404 thực tế.

Không tự bật index cho staging/preview.
Không tự tạo hoặc thay domain khi chưa có cấu hình xác nhận.
Nếu domain chưa sẵn sàng, giữ trạng thái chờ và báo rõ.

Sửa các lỗi có bằng chứng trong phạm vi trên.
Kiểm tra response thực tế và chạy kiểm tra theo hướng dẫn dự án.
Báo URL đã kiểm tra, kết quả và phần chưa xác minh.
```

## 6. Hoàn thiện OG images và thẻ chia sẻ

**Ý nghĩa:** Giúp đường link có ảnh, tiêu đề và mô tả phù hợp khi nền tảng tạo preview. OG images không phải bằng chứng website tăng thứ hạng tìm kiếm.

```text
Hãy hoàn thiện preview khi chia sẻ link website hiện tại.

Đọc hướng dẫn dự án, quy chuẩn style, cấu hình thương hiệu
và tài liệu metadata đúng phiên bản framework.
Tự khám phá các trang quan trọng từ routes, navigation và dữ liệu thật.
Kiểm tra cơ chế metadata và OG images đang có trước khi sửa.

Yêu cầu:
- Có ảnh chia sẻ mặc định.
- Trang nội dung quan trọng có ảnh riêng phù hợp chủ đề.
- Dùng kích thước đề xuất 1200×630 px.
- Tái sử dụng nhận diện và tài sản được phép sử dụng trong dự án.
- Chữ tiếng Việt rõ khi thu nhỏ, có khoảng trống tránh crop.
- Title, description, og:url và og:image khớp từng trang.
- Khai báo alt, kích thước và định dạng ảnh phù hợp.
- Có Twitter Card phù hợp.
- Tránh metadata trùng hoặc cơ chế OG chồng chéo.
- URL ảnh khi xuất bản phải được bot truy cập công khai.

Không tự tạo domain hoặc thông tin kinh doanh.
Không tự triển khai/publish website để lấy URL công khai.

Kiểm tra HTTP status, Content-Type, kích thước ảnh và metadata thực tế.
Chạy kiểm tra theo hướng dẫn dự án.
Nếu có URL công khai, kiểm tra khả năng bot truy cập khi công cụ cho phép.
Báo riêng kiểm tra cục bộ và preview nền tảng đã thực sự xác minh.
Nếu chưa có URL công khai, ghi rõ chưa kiểm chứng preview nền tảng.
```

## 7. Tối ưu ảnh và performance có đo lường

**Ý nghĩa:** Tối ưu theo nguyên nhân và số đo, không chạy theo điểm số bằng cách phá chức năng hoặc thiết kế.

```text
Hãy tìm và sửa các vấn đề performance có tác động lớn nhất
trong website hiện tại.

Đọc hướng dẫn dự án, quy chuẩn style và tài liệu framework đúng phiên bản.
Tự xác định lệnh build/start và các trang đại diện từ source.
Tận dụng công cụ đo hiện có; không tự cài dependency nếu chưa cần thiết.

Trước khi sửa:
- Chạy production build để kiểm tra khi môi trường cho phép.
- Ghi điều kiện đo: URL, viewport, throttling, cache và công cụ.
- Xác định phần tử LCP bằng phép đo nếu có công cụ.
- Kiểm tra ảnh, font và JavaScript tải nặng.
- Kiểm tra layout shift và thao tác phản hồi chậm.

Chọn và sửa hai vấn đề có bằng chứng và tác động rõ nhất.
Tối ưu ảnh đúng kích thước và responsive sizes.
Không lazy load ảnh LCP một cách máy móc.
Không preload mọi ảnh hoặc xóa toàn bộ animation.
Giữ thiết kế và chức năng hiện có; không thay kiến trúc ngoài phạm vi.

Chạy kiểm tra theo hướng dẫn dự án, kiểm tra tương tác và responsive.
Đo lại trong điều kiện tương đương ban đầu.
Không dùng điểm Lighthouse để kết luận INP người dùng thực tế.
Không báo đạt Core Web Vitals nếu chưa có dữ liệu phù hợp.
Nếu không đo được, ghi rõ; không tự tạo số liệu.

Báo cáo nguyên nhân, thay đổi, số đo trước/sau và giới hạn kiểm chứng.
```

## 8. Kiểm tra và bổ sung structured data phù hợp

**Ý nghĩa:** Mô tả nội dung theo cấu trúc máy có thể hiểu, tránh tạo dữ liệu giả chỉ để đủ schema. Schema hợp lệ không bảo đảm được hiển thị rich result.

```text
Hãy đánh giá và hoàn thiện JSON-LD cho website hiện tại khi phù hợp.

Đọc hướng dẫn dự án và cấu hình thương hiệu/indexability.
Tự khám phá loại trang, dữ liệu nội dung và schema đang có.
Đối chiếu tài liệu chính thức hiện hành cho loại schema được đề xuất.

Chỉ dùng schema phù hợp với nội dung và dữ liệu có thật.
Không tự tạo:
- Review hoặc điểm đánh giá.
- Giá hoặc tình trạng hàng.
- Địa chỉ hoặc giờ mở cửa.
- Chứng nhận hoặc thông tin doanh nghiệp.

Tận dụng hệ thống hiện có, tránh khai báo trùng hoặc mâu thuẫn.
Chỉ triển khai khi dữ liệu và quy định indexability của dự án cho phép.
Nếu chưa đủ dữ liệu, ghi rõ điều kiện còn thiếu thay vì cố thêm schema.

Sau khi sửa, kiểm tra cú pháp, nội dung render và tính khớp với trang.
Chạy kiểm tra theo hướng dẫn dự án.
Phân biệt schema hợp lệ, điều kiện rich result và kết quả thực tế.
Không báo đã dùng validator nếu chưa thực sự chạy.
```

## 9. Kiểm chứng toàn bộ thay đổi trước khi bàn giao

**Ý nghĩa:** Phân biệt đã sửa code với đã xác nhận hoạt động đúng; phát hiện regression và phần chưa được kiểm tra.

```text
Hãy kiểm tra lại các thay đổi SEO, performance và OG images vừa thực hiện.

Đọc hướng dẫn dự án.
Tự xác định file thay đổi và URL bị ảnh hưởng từ diff, routes và dữ liệu.
Phân biệt thay đổi thuộc nhiệm vụ với thay đổi có sẵn của người dùng.
Không sửa, revert hoặc commit thay đổi không liên quan.

Kiểm tra:
- Metadata và canonical đúng từng URL.
- Không có metadata trùng hoặc mâu thuẫn.
- OG image truy cập được và đúng nội dung.
- Sitemap, robots và HTTP status phù hợp.
- Schema khớp dữ liệu có thật.
- Liên kết, CTA, menu và responsive vẫn hoạt động.
- Không xuất hiện dữ liệu kinh doanh chưa xác minh.
- Kết quả đo performance có cùng điều kiện để so sánh.

Chạy các lệnh kiểm tra được yêu cầu trong repository.
Sửa lỗi thuộc nhiệm vụ nếu phát hiện, rồi kiểm tra lại phần liên quan.
Không publish, push hoặc thay cấu hình production nếu chưa được yêu cầu.

Trả báo cáo:
Hạng mục | Kết quả | Bằng chứng | Phần chưa kiểm tra.

Liệt kê URL đã kiểm tra, file đã sửa và lệnh thực sự đã chạy.
Chỉ ghi PASS khi đã kiểm chứng.
Không dùng kết quả lần chạy trước để kết luận source hiện tại.
Không cam kết thứ hạng tìm kiếm.
```
