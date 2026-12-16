# Danh mục dấu hiệu AI slop

Mỗi dấu hiệu ghi cách phát hiện: **Quét** là `scripts/design/slop-scan.mjs` bắt được trong mã, kèm mã luật; **Trình duyệt** là phải render mới thấy; **Mắt** là phải người xem đánh giá.

Một dấu hiệu không tự động là lỗi. Nó là lỗi khi không có lý do trong `DESIGN_SYSTEM.md`, spec trang hoặc chế độ bề mặt. Ví dụ kính mờ trên thanh điều hướng dính đầu trang là hợp lý; kính mờ trên mọi thẻ là slop.

## Dấu hiệu tổng thể

Nhìn cả trang, không nhìn từng chi tiết:

- **Trang thay tên được:** đổi tên sản phẩm là thành trang của sản phẩm khác. Bố cục, ảnh, câu chữ không nói gì riêng về sản phẩm này. (Mắt)
- **Bộ đồng phục AI:** nền tối có quầng sáng tím, chữ tiêu đề tô gradient, hàng 3 thẻ icon giống hệt nhau, nút bo tròn có bóng phát sáng. (Mắt)
- **Bộ "biên tập" AI:** nền kem hoặc be, tiêu đề serif nghiêng, nhãn chữ hoa nhỏ đánh số mục, gạch dài trong câu. Kiểu "tinh tế mặc định". (Mắt)
- **Bộ "sticker" AI:** viền đen dày, bóng cứng lệch không mờ, huy hiệu nghiêng như nhãn dán. (Mắt)
- **Mọi section cùng một kiểu:** cùng khung, cùng khoảng cách, cùng hiệu ứng hiện dần khi cuộn. (Mắt)

## Màu và nền

| Dấu hiệu | Phát hiện |
| --- | --- |
| Màu viết cứng, màu mặc định của Tailwind thay vì token | Quét `hardcoded-color`, `hardcoded-color-css` |
| Gradient tím, xanh tím, tím hồng | Quét `ai-purple-gradient` |
| Gradient trang trí trên nút, thẻ, nền mà không có lý do | Quét `gradient` |
| Chữ tô gradient | Quét `gradient-text` |
| Quầng sáng, đốm màu mờ phía sau nội dung | Quét `radial-glow` |
| Bóng phát sáng quanh phần tử, không có độ lệch | Quét `glow-shadow` |
| Chữ xám trên nền màu: chữ phụ trên nền màu phải lấy tông từ màu nền, không dùng xám chung | Mắt, đo bằng `contrast.mjs` |
| Chữ xám nhạt trên nền trắng, tương phản thấp | Trình duyệt, `contrast.mjs` |
| Nền tối với điểm nhấn phát sáng neon | Mắt |
| Đen tuyệt đối `#000` cho chữ hoặc nền lớn | Quét `hardcoded-color`, Mắt |
| Nhiều hơn một màu nhấn, màu nhấn quá bão hòa | Mắt |
| Đổi chủ đề sáng tối giữa trang không có chủ đích | Mắt |

## Khối, viền, bóng

| Dấu hiệu | Phát hiện |
| --- | --- |
| Bóng mặc định của Tailwind thay vì bóng theo token | Quét `default-shadow` |
| Thẻ lồng trong thẻ, khung trong khung quá 2 tầng | Mắt |
| Sọc màu dày một bên khối | Quét `side-stripe` |
| Viền mảnh 1px cộng bóng rộng mềm trên cùng một khối: chọn một trong hai để thể hiện độ nổi | Mắt |
| Bóng cứng lệch không mờ | Quét `hard-offset-shadow` |
| Kính mờ khắp nơi | Quét `glassmorphism` |
| Bo góc quá lớn cho khối lớn, bo góc không theo bậc | Quét `over-round` |
| Nền kẻ lưới, sọc chéo trang trí | Quét `grid-background` |
| Viền màu dày trên phần tử bo tròn | Mắt |
| Khối dính sát mép màn hình, đệm trong quá chật | Trình duyệt |

## Chữ

| Dấu hiệu | Phát hiện |
| --- | --- |
| Một font mặc định cho mọi thứ mà không có lý do: Inter, Roboto, Arial, Open Sans, Helvetica, font hệ thống | Mắt, đối chiếu `DESIGN_SYSTEM.md` |
| Font không hỗ trợ đủ dấu tiếng Việt, dấu bị lệch hoặc rơi về font dự phòng | Trình duyệt |
| Serif nghiêng cho tiêu đề lớn như một thói quen | Mắt |
| Font hiển thị hệ thống (Impact, Arial Black) làm giọng thương hiệu | Mắt |
| Font monospace dùng làm "trang phục công nghệ" thay vì cho mã, số liệu | Mắt |
| Nhãn chữ hoa nhỏ giãn rộng phía trên tiêu đề (eyebrow, kicker) | Quét `eyebrow-label` |
| Huy hiệu dạng viên thuốc phía trên tiêu đề hero | Mắt |
| Ô vuông bo tròn chứa icon đặt trên mỗi tiêu đề | Mắt |
| Tiêu đề, tiêu đề phụ, thân bài gần bằng cỡ nhau | Mắt |
| Tiêu đề hero quá lớn, dài quá 2 đến 3 dòng trên máy tính | Trình duyệt |
| Chữ dưới 12px, thân bài dưới 16px không có lý do | Quét `tiny-text`, Trình duyệt |
| Giãn chữ âm quá mức | Quét `extreme-tracking` |
| Thân bài viết chữ hoa, thân bài giãn chữ rộng | Mắt |
| Căn đều hai bên | Quét `justified-text` |
| Dòng quá dài, quá 75 ký tự | Trình duyệt |
| Khoảng dòng quá chặt cho thân bài | Mắt |
| Một từ đứng lẻ ở dòng cuối tiêu đề | Trình duyệt |
| Nhảy cấp tiêu đề, ví dụ h1 sang h3 | Mắt, đọc snapshot |

## Bố cục

| Dấu hiệu | Phát hiện |
| --- | --- |
| Hàng 3 thẻ cùng cỡ, mỗi thẻ icon, tiêu đề, một câu | Mắt |
| Hero canh giữa, tiêu đề lớn, 2 nút, không có gì riêng | Mắt |
| Bố cục "số to, nhãn nhỏ, vài chỉ số phụ" làm hero | Mắt |
| Nhãn đánh số mục 01, 02, 03 trang trí | Quét `numbered-section-label` |
| Khoảng cách đều tăm tắp mọi chỗ, không phân nhóm | Mắt |
| Tiêu đề gần section trước hơn nội dung của chính nó | Trình duyệt |
| Ảnh và chữ so le quá 2 lần liên tiếp | Mắt |
| Cùng một kiểu bố cục section lặp lại nhiều lần | Mắt |
| Hiện tràn ngang, chữ bị che, menu bị cắt trong khung | Trình duyệt |
| Dùng 100vh làm chiều cao | Quét `h-screen` |
| z-index tùy tiện | Quét `arbitrary-z-index` |

## Chuyển động

| Dấu hiệu | Phát hiện |
| --- | --- |
| Nảy, đàn hồi, easing vượt đích | Quét `bounce-animation`, `overshoot-easing` |
| Chấm nhấp nháy trang trí, con trỏ nhấp nháy giả | Quét `pulse-decoration` |
| Lặp vô hạn, chữ chạy ngang | Quét `infinite-animation` |
| Mọi section hiện dần khi cuộn, mọi thẻ nhô lên khi rê chuột | Mắt |
| Parallax trên chữ, chiếm quyền cuộn trang | Mắt |
| `transition-all` | Quét `transition-all` |
| Chuyển động thuộc tính bố cục | Quét `layout-animation` |
| Nội dung ẩn ở trạng thái mặc định, chỉ hiện khi script chạy | Trình duyệt |
| Con trỏ tùy biến | Quét `custom-cursor` |
| Không tôn trọng thiết lập giảm chuyển động | Mắt, đọc code |

## Câu chữ và nội dung

| Dấu hiệu | Phát hiện |
| --- | --- |
| Emoji thay icon | Quét `emoji` |
| Lorem ipsum, John Doe, Acme, Nguyễn Văn A, số điện thoại giả | Quét `placeholder-content` |
| Từ quảng cáo sáo rỗng: liền mạch, đột phá, nâng tầm, đẳng cấp, giải pháp toàn diện, seamless, elevate | Quét `buzzword` |
| Số tròn trịa kiểu bịa: 99.9%, 10x, 10K+ | Quét `fake-metric` |
| Gạch dài dùng tràn lan | Quét `em-dash` |
| Câu đối kiểu khẩu hiệu: "Không chỉ là X. Mà là Y." | Mắt |
| Cùng một câu lặp lại trong một khối | Mắt |
| Nút ghi "Gửi", "OK", "Có", "Không" thay vì nói rõ hành động | Mắt |
| Lời nhắn lỗi đổ lỗi người dùng, hoặc chỉ có mã lỗi | Mắt |
| Đánh giá, khách hàng, số liệu bịa | Mắt |
| "Cuộn để khám phá", mũi tên nảy dưới hero | Mắt |
| Chú thích dưới mọi ảnh không thêm thông tin | Mắt |

## Hình ảnh và icon

| Dấu hiệu | Phát hiện |
| --- | --- |
| Ảnh thiếu alt | Quét `img-no-alt` |
| Hình minh họa ghép từ khối hình cơ bản, SVG vẽ tay nguệch ngoạc | Mắt |
| Ảnh bị lớp phủ che gần hết | Mắt |
| Ảnh hỏng, đường dẫn rỗng | Trình duyệt |
| Ảnh đại diện là icon người dùng chung chung | Mắt |
| Trộn nhiều bộ icon, độ dày nét không đều | Mắt |
| Icon trang trí ở mọi tiêu đề, không mang nghĩa | Mắt |
| Mặt nạ ảnh hình hữu cơ lởm chởm | Mắt |

## Khả năng truy cập

| Dấu hiệu | Phát hiện |
| --- | --- |
| Tắt viền focus không có thay thế | Quét `outline-none` |
| tabIndex dương | Quét `positive-tabindex` |
| Nút chỉ có icon thiếu nhãn | Mắt, đọc snapshot |
| Placeholder dùng làm nhãn ô nhập | Mắt |
| Chỉ dùng màu để phân biệt trạng thái | Mắt |
| Vùng chạm dưới 44px trên điện thoại | Trình duyệt |
