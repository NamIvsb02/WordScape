# Mức tay nghề tối thiểu

Những điều phải đạt khi dựng giao diện, áp dụng cho mọi trang. Giá trị cụ thể (màu, font, cỡ, bo góc, bóng, preset chuyển động) luôn lấy từ `DESIGN_SYSTEM.md`. File này nói **cách dùng** chúng cho đúng.

## Chữ

- Đặt hệ thống trước khi viết: mỗi vai trò chữ (hiển thị, tiêu đề, tiêu đề nhỏ, thân bài, nhãn) dùng đúng một cấp trong thang `typography`. Dùng ít vai trò và ít họ font nhất mà vẫn rõ thứ bậc.
- Các cấp phải khác nhau rõ. Tiêu đề và thân bài gần cùng cỡ là thứ bậc phẳng.
- Thân bài tối thiểu 16px trên web, trừ vùng dữ liệu dày có lý do. Không chữ nào dưới 12px.
- Độ dài dòng đoạn văn 45 đến 75 ký tự. Dòng càng dài thì khoảng dòng càng lớn.
- Tiêu đề hiển thị tối đa khoảng 6rem. Giãn chữ không âm quá -0.04em.
- Chữ sáng trên nền tối: tăng nhẹ khoảng dòng, giãn chữ, có khi tăng một bậc độ đậm.
- Đoạn văn tách bằng khoảng cách hoặc thụt đầu dòng, không dùng cả hai.
- `text-wrap: balance` cho tiêu đề và khối chữ ngắn canh giữa; `text-wrap: pretty` cho thân bài.
- Chỉ tải font và độ đậm thật sự dùng. Có font dự phòng gần cỡ để tránh nhảy bố cục.
- Font phải hiển thị đúng dấu tiếng Việt ở mọi độ đậm đang dùng.
- Nhấn mạnh trong tiêu đề bằng độ đậm hoặc nghiêng của cùng họ font, không chen một chữ khác họ font.
- Số liệu trong bảng, giá tiền dùng chữ số đều độ rộng (`tabular-nums`).

## Màu

- Dùng màu theo **vai trò**, không theo ô màu: nền trang, nền khối, chữ chính, chữ phụ, hành động, focus, chọn, viền, trạng thái thành công, cảnh báo, lỗi, thông tin.
- Một màu nhấn chính. Màu nhấn dùng ít, cho hành động và điểm cần chú ý.
- Chữ phụ trên nền màu lấy tông từ chính màu nền, không dùng xám chung.
- Tương phản: thân bài và placeholder 4.5:1; chữ lớn 3:1; điều khiển, icon mang nghĩa, viền focus 3:1. Đo bằng `scripts/design/contrast.mjs`.
- Màu không phải tín hiệu duy nhất. Trạng thái có thêm chữ, icon hoặc hình dạng.
- Tránh màu trong suốt chồng lên nhau làm tương phản thay đổi theo nền. Dùng màu đặc.
- Chế độ tối thiết kế riêng độ nổi và tương phản, không đảo màu máy móc. Không dùng đen tuyệt đối và trắng tuyệt đối cho mảng lớn.
- Màu bôi đen văn bản, con trỏ nhập, thanh cuộn, viền focus lấy từ bảng màu, không để mặc định của trình duyệt.

## Bố cục và khoảng cách

- **Phép thử nheo mắt:** làm mờ chi tiết, vẫn phải thấy rõ khối chính, khối phụ và các nhóm theo đúng thứ tự quan trọng.
- Nhóm bằng khoảng cách trước. Chỉ thêm khung, nền, viền khi khoảng cách không đủ.
- Nhịp: trong nhóm thì sát, giữa các nhóm thì rộng. Khoảng trên tiêu đề lớn hơn khoảng dưới tiêu đề.
- Chỉ dùng các bước trong thang `spacing`. Dùng `gap` cho các phần tử anh em.
- Độ nổi chỉ dùng khi làm rõ trạng thái hoặc thứ bậc. Mỗi khối thể hiện độ nổi bằng **viền hoặc bóng**, không cả hai.
- Tối đa 2 tầng khung lồng nhau.
- Lặp lại để người dùng nhận ra quy luật. Chỉ phá quy luật khi nội dung hoặc mức ưu tiên đổi. Khác biệt không phải là mục tiêu.
- Responsive là đổi cấu trúc theo điều quan trọng: sắp lại, gộp, ẩn bớt, chứ không chỉ co nhỏ.
- Thứ tự DOM và thứ tự focus khớp thứ tự nhìn.
- Một trang một chủ đề sáng hoặc tối.
- Chiều cao màn hình dùng `dvh`, không dùng `vh`.

## Thành phần và trạng thái

- Mọi thành phần tương tác có đủ: mặc định, rê chuột, focus nhìn thấy được, đang nhấn, vô hiệu hóa, đang tải.
- Mọi khu hiển thị dữ liệu có đủ: đang tải, rỗng, lỗi, không đủ quyền.
- Đang tải dùng skeleton giống hình dạng nội dung thật khi tải lâu hơn khoảng 300ms. Không dùng một vòng quay chung cho cả trang.
- Trạng thái rỗng phân biệt: lần đầu dùng, không có kết quả, đang lọc, không đủ quyền, lỗi. Mỗi loại nói điều cần làm tiếp.
- Thử dữ liệu khó: tên rất dài, danh sách 1.000 dòng, ảnh không tải được, số tiền rất lớn, chuỗi không dấu cách.
- Nút gọi API có trạng thái đang tải và chống bấm hai lần.
- Hành động khó đảo ngược có bước xác nhận nói rõ đối tượng và hậu quả. Hoàn tác được thì ưu tiên hoàn tác thay vì hỏi xác nhận.
- Mỗi trang dùng một kiểu nút chính, một kiểu thẻ, một thang bo góc, một kiểu liên kết.

## Chuyển động

- Chuyển động phải giải thích điều gì đó: trạng thái đổi, quan hệ giữa các phần, thứ bậc. Không có lý do thì bỏ.
- Mỗi trang tối đa một khoảnh khắc chuyển động được chăm chút. Không rải hiệu ứng hiện dần cho mọi section.
- Thời lượng: phản hồi tức thì 100 đến 150ms; đổi trạng thái thường 150 đến 300ms; mở lớp phủ, chuyển trang 300 đến 500ms. Thoát nhanh hơn vào.
- Easing giảm tốc tự nhiên, ví dụ `cubic-bezier(0.16, 1, 0.3, 1)`. Không nảy, không đàn hồi.
- Chỉ chuyển động `transform` và `opacity`. Không chuyển động `width`, `height`, `top`, `left`, `margin`.
- Rê chuột không được làm xê dịch phần tử bên cạnh.
- Nội dung phải nhìn thấy ở trạng thái mặc định, script lỗi vẫn đọc được trang.
- Có nhánh cho `prefers-reduced-motion`: bỏ chuyển động dịch chuyển, giữ đổi màu, độ mờ và thay đổi trạng thái có nghĩa.
- Chỉ dùng preset có tên trong `DESIGN_SYSTEM.md`. Không lặp vô hạn trừ chỉ báo đang tải.

## Câu chữ

- Dùng ngôn ngữ của sản phẩm và người dùng, không dùng giọng quảng cáo.
- Mỗi trạng thái trả lời: điều gì vừa xảy ra, điều gì quan trọng, làm gì tiếp. Mỗi ý nói một lần.
- Nút ghi động từ cộng đối tượng: "Thêm vào giỏ", "Hủy đơn hàng", không ghi "OK", "Gửi", "Có".
- Lỗi nói: hỏng gì, vì sao nếu biết, cách khắc phục. Không đưa mã lỗi nội bộ làm thông điệp chính. Không đổ lỗi người dùng.
- Ô nhập có nhãn luôn hiện. Placeholder chỉ là ví dụ. Yêu cầu nhập ghi trước khi gửi, lỗi ghi ngay dưới ô.
- Đang tải nói tên việc đang làm. Không bịa tiến độ.
- Không bịa số liệu, đánh giá, khách hàng. Nội dung chưa có thì để trống có đánh dấu và hỏi.
- Viết câu đầy đủ để dịch được, không ghép mảnh câu bằng biến.
- Đổi câu chữ mang thông tin thật (giá, chính sách, cam kết) thì hỏi trước.

## Hình ảnh và icon

- Một bộ icon duy nhất theo `DESIGN_SYSTEM.md`, cùng độ dày nét, cùng cỡ theo bậc.
- Icon phải mang nghĩa. Không đặt icon trang trí trên mọi tiêu đề.
- Ảnh có `alt` nói thông tin của ảnh. Ảnh trang trí dùng `alt=""`.
- Không dùng ảnh minh họa giả làm ảnh sản phẩm thật. Thiếu ảnh thì để chỗ trống có đánh dấu và báo danh sách ảnh cần.
- Ảnh có kích thước cố định hoặc tỷ lệ khung để không nhảy bố cục khi tải.

## Khả năng truy cập

- Đi hết luồng chính chỉ bằng bàn phím. Focus nhìn thấy được. Esc đóng hộp thoại, focus quay về nút đã mở.
- Nút chỉ có icon có nhãn truy cập. Ô nhập có nhãn gắn với ô.
- Thay đổi trạng thái quan trọng (thêm vào giỏ, lỗi gửi form) được trình đọc màn hình đọc lên.
- Phóng to 200% vẫn dùng được. Tôn trọng cỡ chữ người dùng đặt.
- Vùng chạm tối thiểu 44 x 44px trên điện thoại.
- Cấp tiêu đề liên tục, không nhảy cấp.
