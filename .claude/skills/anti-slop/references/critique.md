# Chế độ bề mặt, thang chấm và mức nghiêm trọng

## Chế độ bề mặt

Chọn theo **từng trang**, không theo cả sản phẩm. Một sàn thương mại có trang chủ công khai và khu quản lý là hai chế độ khác nhau.

| Chế độ | Trang điển hình | Người dùng cần | Mức táo bạo |
| --- | --- | --- | --- |
| Thuyết phục | Trang chủ công khai, trang giới thiệu, landing | Hiểu nhanh và quyết định | Cam kết trọn một hướng. Được có một điểm nhấn thị giác lớn |
| Vận hành | Bảng điều khiển, quản lý đơn, form, bảng dữ liệu, khu SELLER, ADMIN | Quét nhanh, nhất quán, ít sai | Kiềm chế, chính xác. Không hiệu ứng trang trí |
| Đọc | Tài liệu, bài viết, chính sách, chi tiết dài | Hiểu nội dung | Chữ là trung tâm. Gần như không trang trí |
| Trải nghiệm | Trình xem 3D, thư viện ảnh, portfolio | Nội dung chính dẫn dắt | Khung giao diện lùi lại, nhường chỗ cho nội dung |

Gợi ý theo cột Vùng trong `page-map.md`: vùng công khai thường là Thuyết phục; khu người dùng, khu quản lý là Vận hành; trang chính sách là Đọc. Spec trang ghi chế độ khác thì theo spec.

### Ba núm chỉnh

Dùng để nói rõ mức mong muốn, ghi trong chế độ `brief` hoặc spec trang. Thang 1 đến 10.

| Núm | Thấp (1 đến 3) | Giữa (4 đến 7) | Cao (8 đến 10) |
| --- | --- | --- | --- |
| Độ phá cách bố cục | Đối xứng, lưới đều, dễ đoán | Lệch có chủ đích, tỷ lệ ảnh khác nhau | Lưới tỷ lệ phân số, khoảng trống lớn, chồng lớp |
| Chuyển động | Chỉ phản hồi rê chuột và nhấn | Chuyển trạng thái mượt, xuất hiện theo nhịp | Một cảnh chuyển động được chăm chút theo cuộn |
| Mật độ | Thoáng, như phòng trưng bày | Cân bằng, như ứng dụng hằng ngày | Dày, như buồng lái: đường kẻ 1px, chữ số đều độ rộng |

Mức mặc định gợi ý: Thuyết phục 6 / 5 / 3; Vận hành 3 / 2 / 6; Đọc 2 / 1 / 3; Trải nghiệm 5 / 4 / 2. Mọi mức ở trên vẫn phải nằm trong `DESIGN_SYSTEM.md`. Ở mọi mức, trên màn hình dưới 768px bố cục phải về một cột rõ ràng.

## Thang chấm 10 heuristic

Mỗi heuristic chấm 0 đến 4: 0 hỏng hẳn, 1 lỗi nặng, 2 dùng được nhưng nhiều vấn đề, 3 tốt có lỗi nhỏ, 4 không chê được. Heuristic không áp dụng cho chế độ Thuyết phục hoặc Trải nghiệm thì ghi "không áp dụng" và quy đổi tổng về thang 40.

1. **Hiển thị trạng thái hệ thống:** người dùng luôn biết đang xảy ra gì: đang tải, đã lưu, lỗi.
2. **Khớp với thế giới thật:** từ ngữ, thứ tự, biểu tượng quen với người dùng, không dùng thuật ngữ nội bộ.
3. **Người dùng kiểm soát:** có lối thoát, quay lại, hủy, hoàn tác.
4. **Nhất quán:** cùng một việc thì cùng một cách trình bày và cùng tên gọi.
5. **Phòng lỗi:** ngăn lỗi trước khi xảy ra: ràng buộc nhập, xác nhận hành động nguy hiểm, nút vô hiệu khi chưa đủ điều kiện.
6. **Nhận ra hơn nhớ lại:** thông tin cần dùng hiển thị sẵn, không bắt nhớ từ màn hình trước.
7. **Linh hoạt và hiệu quả:** người dùng quen làm nhanh được, người mới vẫn làm được.
8. **Thẩm mỹ và tối giản:** không có gì thừa cạnh tranh sự chú ý. Đây là chỗ chấm slop.
9. **Giúp phục hồi lỗi:** lời nhắn lỗi nói rõ vấn đề và cách sửa.
10. **Trợ giúp:** chỗ khó có gợi ý tại chỗ.

| Tổng trên 40 | Xếp loại |
| --- | --- |
| 36 đến 40 | Xuất sắc, giao được |
| 28 đến 35 | Tốt, sửa lỗi nhỏ |
| 20 đến 27 | Chấp nhận được, cần sửa đáng kể |
| 12 đến 19 | Kém |
| 0 đến 11 | Hỏng |

## Danh sách tải nhận thức

Đếm số mục không đạt: 0 đến 1 là tải thấp, 2 đến 3 là vừa, từ 4 là cao.

1. Mỗi màn hình có một trọng tâm rõ.
2. Thông tin chia thành nhóm nhỏ, mỗi nhóm không quá khoảng 4 mục.
3. Mục liên quan đứng gần nhau.
4. Thứ bậc thị giác dẫn mắt theo đúng thứ tự quan trọng.
5. Mỗi lúc chỉ bắt người dùng quyết định một việc.
6. Số lựa chọn hiển thị cùng lúc không quá khoảng 4, phần còn lại ẩn sau "thêm".
7. Không bắt người dùng nhớ thông tin từ màn hình khác.
8. Chi tiết nâng cao chỉ hiện khi cần.

Lỗi hay gặp: tường lựa chọn, bắt nhớ qua màn hình, điều hướng bị giấu, thuật ngữ khó, nhiễu thị giác, mẫu không nhất quán, bắt làm nhiều việc cùng lúc, chuyển ngữ cảnh liên tục.

## Persona

Chọn 2 đến 3 persona hợp với chế độ bề mặt, đi qua luồng chính bằng mắt của từng người.

| Persona | Mô tả | Câu hỏi kiểm tra |
| --- | --- | --- |
| Người dùng quen, sốt ruột | Dùng hằng ngày, muốn nhanh | Có phím tắt, thao tác hàng loạt không? Có bước thừa không? |
| Người mới, bối rối | Lần đầu vào | Biết bắt đầu từ đâu không? Có thuật ngữ khó hiểu không? |
| Người dùng trình đọc màn hình, bàn phím | Không dùng chuột | Đi hết luồng bằng bàn phím được không? Trạng thái có được đọc lên không? |
| Người thử giới hạn | Cố tình nhập sai, bấm liên tục, dữ liệu lạ | Nhập sai, bấm hai lần, mất mạng giữa chừng thì sao? |
| Người dùng điện thoại, phân tâm | Một tay, mạng chậm, bị ngắt quãng | Nút đủ lớn không? Quay lại sau có mất dữ liệu không? |

Gợi ý: Thuyết phục chọn người mới, người thử giới hạn, người dùng điện thoại. Vận hành chọn người dùng quen, người dùng bàn phím, người thử giới hạn. Đọc chọn người mới, người dùng trình đọc màn hình.

## Mức nghiêm trọng

| Mức | Ý nghĩa |
| --- | --- |
| P0 | Chặn: người dùng không hoàn thành được việc chính, mất dữ liệu, lộ dữ liệu, không dùng được bằng bàn phím |
| P1 | Nặng: phải sửa trước khi phát hành. Vi phạm design system, thiếu trạng thái, tương phản không đạt, slop lộ rõ ở vùng quan trọng |
| P2 | Nhẹ: gây khó chịu nhưng có cách khác. Slop ở vùng phụ, câu chữ chưa rõ |
| P3 | Trau chuốt: không ảnh hưởng dùng, làm trang tinh hơn |

Mẹo: nếu lỗi khiến người dùng phải liên hệ hỗ trợ thì tối thiểu là P1.
