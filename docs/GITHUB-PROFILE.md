# Cập nhật GitHub Profile

## Đưa lên profile cá nhân

Repository hiện tại là `Khanhht801/my-portfolio`. Để README xuất hiện trên trang cá nhân, chép các file dưới đây sang repository công khai **`Khanhht801/Khanhht801`**, với `README.md` ở thư mục gốc. Repository profile này đã tồn tại tại thời điểm kiểm tra; hãy đối chiếu nội dung đang có trước khi thay thế.

- `README.md`
- Toàn bộ `assets/profile/`
- `scripts/profile-assets.py`
- `tests/profile-assets.test.py`
- `.github/workflows/profile-assets.yml`
- `docs/GITHUB-PROFILE.md` và `docs/PORTFOLIO.md` để các liên kết tài liệu vẫn hoạt động.

Không cần chép source React, package.json hay workflow deploy-pages sang repository profile. Việc sửa trong workspace này chưa thay đổi profile đang hiển thị trên GitHub.

### Khi mục “Hành trình” vẫn hiển thị nội dung cũ

GitHub hiển thị profile từ `README.md` ở thư mục gốc của repository `Khanhht801/Khanhht801`. Trong dự án này, dùng `README.md` làm bản chính; `profile.md` là bản sao có cùng nội dung để tránh xuất bản nhầm phiên bản. Chưa có bước tự động đồng bộ hai file: sau khi sửa README, chạy `Copy-Item -LiteralPath README.md -Destination profile.md` từ thư mục dự án và kiểm tra lại trước khi commit.

Sau đó chép `README.md` đã cập nhật sang repository `Khanhht801/Khanhht801` và commit/push lên nhánh mặc định của repository đó. Chỉ push lên `my-portfolio` hoặc chạy workflow `Build and deploy portfolio to GitHub Pages` sẽ không cập nhật README ở repository profile. Workflow `Refresh GitHub profile analytics` chỉ cập nhật ảnh thống kê, không đồng bộ nội dung Markdown.

Để xác định đúng phiên bản, mở trực tiếp `README.md` trên nhánh mặc định của `Khanhht801/Khanhht801` và kiểm tra bảng có thứ tự **T9/2024 → hiện tại**, **T8/2025 → hiện tại**, **2026**. Nếu file từ xa vẫn có `2025 → nay` ở hàng đầu thì nội dung README mới chưa được đưa đến đúng nơi.

Sau khi chép, mở **Actions → Refresh GitHub profile analytics → Run workflow** trên nhánh mặc định. Workflow chạy hằng ngày lúc **08:23 giờ Việt Nam (01:23 UTC)**. Lịch có thể bị GitHub trì hoãn; workflow định kỳ chỉ chạy từ nhánh mặc định, và GitHub có thể vô hiệu lịch sau thời gian dài repository công khai không hoạt động. Nếu branch protection chặn bot ghi trực tiếp, chạy script cục bộ và đưa assets qua pull request theo quy định repository. Workflow dùng `GITHUB_TOKEN` có quyền `contents: write`, không cần tạo PAT.

## Nội dung và nhận diện

- Mở mục thu gọn **Thông tin chờ bổ sung**, tìm `[BỔ SUNG:` để thêm LinkedIn, TikTok, sở thích, nghiên cứu AI và hoạt động cộng đồng. Chỉ thêm thông tin có thật; xóa hàng không phù hợp khi xuất bản.
- Cập nhật mô tả và liên kết ở bảng Featured Projects khi sản phẩm thay đổi. Không dùng số người dùng, thành tích hoặc tỷ lệ tăng trưởng chưa xác minh.
- Tên, vai trò, trường học, kinh nghiệm và email được lấy từ `src/sections/About.jsx`, `Hero.jsx`, `Experience.jsx`, `Contact.jsx` và `Footer.jsx`.
- Vai trò, giá trị dự án được đối chiếu với các case study trong `src/sections/`. Công nghệ FutureLearn và LearnSpace được kiểm tra thêm qua `package.json` trong repository công khai tương ứng.
- Banner đang dùng là `assets/profile/banner.png`, tạo bằng ImageGen tích hợp với ảnh tham chiếu `public/og/portfolio.png` và chân dung `image/chandung2remove.png`. Nhận diện theo website: nền kem `#FFFBF5`, xanh `#007BFF`, chữ than `#292524`, điểm nhấn cam `#FF8A00`, kiểu chữ grotesk đậm và hình nền organic sau chân dung. Ảnh 3:1 dùng chung cho Light/Dark Mode và liên kết tới website. Prompt đầy đủ nằm tại `assets/profile/banner-prompt.txt`. Hai banner SVG cũ được giữ làm phương án dự phòng, hiện không được README tải.
- Icon nét mảnh nằm trong `assets/profile/icons/`, dùng SVG cục bộ không có script hoặc font ngoài. Khi thêm mục, tái sử dụng icon có sẵn và luôn giữ nhãn văn bản bên cạnh.
- Màu: xanh `#0969DA` / `#58A6FF`, nền trung tính và chữ trung tính. Badge cùng một kiểu `flat-square`, logo trắng. Các biến thể sáng/tối là các sắc độ cùng hệ màu.
- README dùng `<picture>` để chọn hình theo theme, Markdown cho nội dung và `<details>` để thu gọn thống kê phụ. Không có CSS hoặc JavaScript tùy chỉnh trong README.
- Typing animation chạy một lượt; người bật reduced motion nhận `intro-static.svg`. Nội dung tương đương vẫn có ở alt text và phần giới thiệu. Không thêm snake vì animation này ít bổ sung thông tin cho định hướng tối giản hiện tại.
- Typing dùng triết lý tiếng Việt trên portfolio: “Học điều mới. Làm điều tốt. Tạo điều khác biệt.” Slogan “Không chỉ viết code. Tôi xây trải nghiệm.” nằm trên banner, không lặp thêm ngay dưới ảnh.
- README hiện dùng `assets/profile/intro-typing.svg` thay dịch vụ Typing SVG bên ngoài: bốn câu, mỗi câu năm giây, chạy một lượt rồi giữ câu cuối. SVG dùng SMIL, không JavaScript/CSS/font ngoài. Khi chỉnh câu trong SVG, cập nhật cả alt text; người bật reduced motion nhận `intro-static.svg`. Khi xuất bản, chép cả hai SVG sang repository profile. URL banner đang trỏ cố định tới phiên bản đã tạo; khi đổi banner, cập nhật URL theo commit chứa ảnh mới.

## Cập nhật thống kê

Chạy từ thư mục dự án với Python 3.13 trở lên, không cần cài thư viện:

```powershell
python scripts/profile-assets.py
```

Kiểm tra parser, cách tính streak khi ngày cuối chưa có đóng góp, bộ lọc repository và việc giữ snapshot khi lỗi bằng `python -B tests/profile-assets.test.py`. Workflow cũng chạy các kiểm tra này trước khi cập nhật ảnh.

Script tạo tám SVG: stats, languages, streak và activity, mỗi loại có bản sáng/tối. Username nằm trong hằng `USER` đầu script. Nếu đổi tài khoản, sửa thêm liên kết README và banner. Có thể truyền `GH_TOKEN` qua biến môi trường để tăng giới hạn REST API; không đưa token vào file hoặc commit.

Nguồn và cách tính:

- GitHub REST API: số repository công khai, followers và tổng stars trên repository công khai sở hữu không phải fork.
- Ngôn ngữ: tổng số byte từng ngôn ngữ trên toàn bộ repository công khai sở hữu không phải fork, bao gồm repository đã archive. Hiển thị năm ngôn ngữ đứng đầu, tỷ lệ tính trên tất cả ngôn ngữ; không bắt buộc tổng năm mục bằng 100%. Đây là phân bố mã nguồn, không phải mức độ thành thạo.
- Streak và đồ thị: lịch đóng góp công khai tại `https://github.com/users/Khanhht801/contributions`. Dùng ngày và số đóng góp từ tooltip HTML, kiểm tra lịch liên tục và đủ dữ liệu trước khi ghi assets. Endpoint HTML có thể đổi cấu trúc; script sẽ báo lỗi và giữ snapshot cũ khi không đọc được. Không dùng số 0 giả làm fallback.
- Current streak: chuỗi ngày có đóng góp kết thúc ở ngày cuối lịch; nếu ngày cuối bằng 0, tính ngược từ ngày liền trước. Longest streak và tổng contributions chỉ trong cửa sổ lịch, không phải toàn bộ lịch sử tài khoản. Ngày theo lịch GitHub, không tự chuyển múi giờ.
- Activity: 31 ngày cuối lịch; chiều cao cột theo số đóng góp, tooltip có ngày và số lượng. Ngày không đóng góp có nét nền nhỏ để phân biệt với dữ liệu bị thiếu.
- Lịch công khai có thể chứa tổng đóng góp private nếu chủ tài khoản bật hiển thị; script không đọc nội dung repository private. Ngày cập nhật UTC được ghi trong card Stats.

Mọi yêu cầu mạng và bước render hoàn tất trước khi ghi SVG. Nếu refresh lỗi, workflow không commit; snapshot trước đó vẫn hiển thị. Xem nhật ký Actions và ngày trên card để nhận biết dữ liệu cũ.

## Kiểm tra trước khi xuất bản

1. Xem tab **Preview** của README trên GitHub ở Light và Dark Mode, sau đó kiểm tra trên màn hình nhỏ. Chữ trong banner và biểu đồ sẽ co theo ảnh; nội dung chính vẫn có bằng văn bản Markdown.
2. Mở các link repository, website và email; thay placeholder bằng dữ liệu đã xác minh.
3. Kiểm tra ảnh ngoài trả HTTP 200 và Content-Type ảnh. HTTP 200 chưa đủ: SVG cần có nội dung đúng, không phải thông báo lỗi của dịch vụ.
4. Chạy lại script, mở SVG và xem ngày cập nhật. Khi đổi parser hoặc cách tính streak, dùng dữ liệu lịch có khoảng trống và ngày cuối bằng 0 để kiểm tra.

Chỉ còn hai nhà cung cấp hình bên ngoài khi xem README: **Shields.io** và **Readme Typing SVG**. Card analytics và banner được phục vụ từ chính repository. Tại lần kiểm tra này, các endpoint GitHub Readme Stats trả 503 và Activity Graph trả 402, nên chúng không được nhúng vào README.

## Tài liệu tham khảo

- [GitHub: Profile README, picture, bảng và details](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github)
- [GitHub REST: repository languages trả dữ liệu theo byte](https://docs.github.com/en/rest/repos/repos#list-repository-languages)
- [Readme Typing SVG: tham số và hướng dẫn](https://github.com/DenverCoder1/readme-typing-svg)
- [GitHub Actions: scheduled workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

Tài liệu vận hành ứng dụng React trước đây được giữ nguyên tại [PORTFOLIO.md](PORTFOLIO.md).

## Kết quả kiểm tra phiên bản đầu

- GitHub Markdown API render README thành công (HTTP 200); liên kết cục bộ, alt text và 11 SVG qua kiểm tra cú pháp XML.
- Tất cả URL HTTPS được nhúng trong README trả 200 tại thời điểm kiểm tra, gồm repository, demo, badge, typing và Facebook. Đây là trạng thái tại một thời điểm, không bảo đảm dịch vụ luôn hoạt động; mailto được đối chiếu với thông tin trong source, chưa gửi thư.
- Đã chạy script với dữ liệu GitHub thật và ba kiểm thử offline thành công. README vận hành cũ được đối chiếu nguyên văn với phiên bản Git trước khi sửa.
- Đã xem screenshot Chrome headless cho bản sáng/tối ở viewport desktop 1000px, dùng HTML do GitHub Markdown API render với CSS mô phỏng để preview cục bộ. Đây chưa phải screenshot trang profile thật trên github.com.
- Bản kiểm tra 390px bằng CLI bị cắt theo viewport tối thiểu của trình duyệt; lần thử kiểm tra viewport qua cổng debug bị hệ thống duyệt tự động chặn. Chưa xác minh mobile 390px. Cần kiểm tra trực tiếp trên GitHub sau khi chép file.
- Workflow đã được tạo và kiểm tra nội dung cục bộ, chưa chạy trên GitHub Actions vì chưa push hoặc thay đổi repository profile từ xa.

## Bản rút gọn với banner ImageGen ban đầu

Giảm khoảng 54% lượng từ trong README theo phép đếm bỏ thẻ HTML và URL. About còn một câu và ba dòng; mô tả dự án ngắn hơn, thông tin chờ bổ sung nằm trong mục thu gọn. Thêm tám icon SVG cục bộ, ba badge liên hệ và banner `banner.png` (2172×724, khoảng 1,6 MB), được tạo bằng ImageGen tích hợp. Prompt đầy đủ được lưu cạnh ảnh tại `banner-prompt.txt`.

Đã kiểm tra lại liên kết cục bộ, cú pháp SVG, badge mới trả HTTP 200 và GitHub Markdown API render thành công. Đã xem preview desktop sáng/tối bằng Chrome headless với CSS mô phỏng GitHub. Phần kiểm chứng mobile và profile thật trên GitHub vẫn cần thực hiện sau khi đưa file lên.

## Banner đồng bộ portfolio

Đã thay banner navy bằng banner kem/xanh/cam có chân dung thật, dựa trên Hero, CSS và ảnh OG của portfolio hiện tại. Giữ bố cục README rút gọn; Việt hóa typing và ảnh fallback, bỏ câu slogan lặp, thêm liên kết website trên banner. Khi đổi nhận diện, cập nhật ảnh tham chiếu và prompt trước khi tạo lại banner; không tự thay chân dung bằng người khác hoặc thêm thông tin cá nhân chưa xác minh.
