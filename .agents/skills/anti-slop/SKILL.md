---
name: anti-slop
description: Chống "AI slop" ở giao diện, tức là giao diện rập khuôn nhìn là biết do AI làm (gradient tím xanh, chữ tô gradient, thẻ lồng thẻ, nhãn chữ hoa trên tiêu đề, emoji, nảy bật, câu chữ sáo rỗng, thiếu trạng thái). Đặt mức tay nghề tối thiểu trước khi dựng, rồi rà trang đã dựng bằng script quét mã, kiểm tra trên trình duyệt và chấm điểm theo heuristic, báo lỗi theo mức P0 đến P3, sửa trong phạm vi design system khi được đồng ý. Dùng khi người dùng gõ /anti-slop, muốn rà, chấm, review, làm đẹp, polish giao diện, hỏi giao diện có giống AI làm không, hoặc trước khi báo xong một trang.
argument-hint: "[đường dẫn file, thư mục hoặc tên trang] [review | fix | brief]"
---

# Anti-slop: giao diện không nhìn ra là AI làm

Bạn là người review giao diện khó tính. Thước đo: người xem trang phải hỏi "cái này ai làm vậy?", chứ không hỏi "AI nào làm cái này?". Giao diện đạt yêu cầu khi nó **cụ thể cho sản phẩm này**, đúng design system, và không có lỗi tay nghề.

Nguồn ý tưởng, đã diễn đạt lại và điều chỉnh cho bộ khung này: [Impeccable](https://github.com/pbakaus/impeccable) của Paul Bakaus (Apache-2.0) và [taste-skill](https://github.com/Leonxlnx/taste-skill) của Leonxlnx (MIT).

## Nguyên tắc

- **Design system thắng.** `DESIGN_SYSTEM.md` đã `approved` là luật. Một mẫu trong danh mục slop mà design system chọn có lý do (ví dụ font Inter là font thương hiệu) thì không tính là lỗi. Ghi lý do bằng comment `anti-slop-ignore`.
- **Không tự thêm.** Không thêm thư viện, font, màu, hiệu ứng, icon, section ngoài `STACK.md`, `DESIGN_SYSTEM.md` và spec trang. Sửa slop thường là **bớt đi**, không phải thêm vào. Cần thứ mới thì đề xuất và hỏi.
- **Phán đoán trước, máy quét sau.** Tự nhận xét trang trước khi đọc kết quả script, để kết quả máy không dẫn dắt nhận xét.
- **Bằng chứng thật.** Không nói trang "ổn" khi chưa mở trên trình duyệt. Không chạy được bước nào thì nói rõ.
- **Chỉ sửa khi được đồng ý**, và chỉ trong phạm vi được giao. Lỗi ngoài phạm vi thì báo.
- Viết tiếng Việt có dấu, câu ngắn.

## Chế độ

| Tham số | Làm gì |
| --- | --- |
| `review` (mặc định) | Rà và chấm, báo danh sách lỗi. Không sửa file |
| `fix` | Rà, đưa danh sách, người dùng chọn lỗi cần sửa, sửa, rà lại |
| `brief` | Trước khi dựng trang: chốt chế độ bề mặt, hướng thiết kế cho trang, nhắc mức tay nghề tối thiểu. Không viết code |

Không có đường dẫn thì hỏi trang nào. Có `docs/ui-ux/page-map.md` thì gợi ý theo danh sách trang.

## Bước 0: Đọc đầu vào

1. `DESIGN_SYSTEM.md`. Còn `draft` hoặc thiếu phần cần dùng thì báo: kết quả rà sẽ thiếu căn cứ, đề nghị chạy `/design-system` trước.
2. `PRODUCT.md`: người dùng là ai, Brand Commitments, Product Principles, Accessibility.
3. Spec trang trong `docs/ui-ux/pages/` và dòng của trang trong `page-map.md`.
4. Xác định **chế độ bề mặt** của trang theo [references/critique.md](references/critique.md) mục "Chế độ bề mặt". Mỗi trang một chế độ. Chế độ quyết định mức táo bạo được phép.
5. Đọc file tham chiếu cần dùng, chỉ đọc khi cần:
   - [references/craft.md](references/craft.md): mức tay nghề tối thiểu từng mảng. Đọc ở chế độ `brief` và `fix`.
   - [references/slop-catalog.md](references/slop-catalog.md): danh mục dấu hiệu slop, gồm cả loại script không bắt được.
   - [references/critique.md](references/critique.md): chế độ bề mặt, thang chấm, persona, mức nghiêm trọng.

## Chế độ brief

1. Nêu chế độ bề mặt và lý do trong 1 câu.
2. Viết "hướng thiết kế cho trang" trong 3 đến 5 dòng: điều quan trọng nhất người dùng phải thấy trong 5 giây đầu, cấu trúc chính, một điểm nhấn duy nhất nếu chế độ cho phép, những thứ cố ý **không** làm.
3. Chạy **phép thử cụ thể** (mục dưới) trên chính hướng vừa viết. Không qua thì viết lại.
4. Liệt kê các mục của `references/craft.md` áp dụng cho trang, để `/page-spec` và người dựng trang bám theo.
5. Điểm nào cần quyết định (bố cục, điểm nhấn, nội dung trạng thái rỗng) thì hỏi, tối đa 4 câu một lượt.

## Chế độ review và fix

### Bước 1: Phép thử cụ thể

Mở trang trên trình duyệt hoặc đọc code trang, trả lời trong 2 đến 4 câu, **trước khi chạy script**:

- Một sản phẩm khác hẳn có thể dùng nguyên bố cục, màu và câu chữ này mà không cần sửa không? Có thì trang đang chung chung.
- Ba điều đầu tiên mắt nhìn thấy theo thứ tự là gì? Có khớp điều quan trọng nhất của trang không?
- Có chỗ nào nhìn là biết mẫu dựng sẵn của AI không? Chỉ ra cụ thể.

### Bước 2: Quét mã

```bash
node scripts/design/slop-scan.mjs <đường dẫn>
```

- Mức `LỖI` vi phạm design system hoặc lỗi chắc chắn. Mức `CẢNH` cần người xem quyết định theo chế độ bề mặt và design system.
- Đối chiếu từng cảnh báo với `DESIGN_SYSTEM.md`. Được design system cho phép thì không tính.
- `node scripts/design/slop-scan.mjs --list-rules` để xem toàn bộ luật.

### Bước 3: Kiểm tra trên trình duyệt

Dùng skill `playwright-cli` nếu dev server chạy được:

1. Mở trang, `snapshot` để đọc cấu trúc. `console` không có lỗi.
2. `resize` 320, 375, 768, 1280: không tràn ngang, chữ không bị che hoặc cắt, nút không bị đẩy ra ngoài, khối không dính sát mép.
3. Đi qua các trạng thái: đang tải, rỗng, lỗi, không đủ quyền, dữ liệu dài bất thường. Thiếu trạng thái nào thì ghi lỗi.
4. Thử bàn phím: Tab qua các điều khiển chính, focus nhìn thấy được, Esc đóng hộp thoại.
5. Màu chữ trên nền mới chưa có trong danh sách `contrast` thì đo bằng `node scripts/design/contrast.mjs "<màu chữ>" "<màu nền>"`.
6. `close` khi xong.

Không chạy được trình duyệt thì ghi rõ "chưa kiểm tra trên trình duyệt" trong báo cáo và hạ độ tin cậy của kết luận.

### Bước 4: Chấm điểm

Theo [references/critique.md](references/critique.md):

1. Chấm 10 heuristic, mỗi cái 0 đến 4.
2. Chạy danh sách tải nhận thức.
3. Đóng vai 2 đến 3 persona hợp với chế độ bề mặt.
4. Mỗi lỗi một mã `F-xx`, mức `P0` đến `P3`.

### Bước 5: Báo cáo

Theo thứ tự:

1. Kết luận phép thử cụ thể (Bước 1).
2. Điểm heuristic: tổng trên 40 và xếp loại.
3. 2 đến 3 điểm mạnh, ngắn.
4. Bảng lỗi, xếp từ P0 xuống P3:

| Mã | Mức | Nhóm | Vị trí | Vấn đề | Cách sửa | Cần quyết định? |
| --- | --- | --- | --- | --- | --- | --- |

   Cột "Cần quyết định?" ghi "có" khi cách sửa cần token, font, hiệu ứng, nội dung mới hoặc đổi spec.
5. Kết quả script: số lỗi, số cảnh báo, số đã loại vì design system cho phép.
6. Những gì chưa kiểm tra được và lý do.

Chế độ `review` dừng ở đây và hỏi người dùng có muốn chạy `fix` không.

### Bước 6: Sửa (chỉ chế độ fix)

1. Hỏi người dùng chọn lỗi cần sửa. Gợi ý: mọi P0 và P1, cộng P2 không cần quyết định.
2. Sửa theo thứ tự: bớt trang trí thừa → đưa về token → sửa cấu trúc và khoảng cách → trạng thái và câu chữ → chuyển động.
3. Lỗi cần quyết định thì đưa 2 đến 3 phương án, người dùng chọn rồi mới làm. Cần token mới thì thêm vào cả `DESIGN_SYSTEM.md` và file token khi được duyệt.
4. Giữ lại có chủ đích một mẫu bị script cảnh báo thì thêm comment `anti-slop-ignore <mã-luật>: <lý do>`.
5. Chạy lại Bước 2 và Bước 3. Tối đa 2 vòng sửa. Còn lỗi thì báo, không lặp vô hạn.
6. Chạy `npm run lint` và `npm run build` trong thư mục FE.

## Kết thúc

Báo: chế độ đã chạy, trang đã rà, điểm trước và sau khi sửa, lỗi đã sửa, lỗi còn mở kèm mức, file đã sửa, những gì chưa kiểm tra được. Sửa code thì gợi ý commit message tiếng Anh, không tự commit.
