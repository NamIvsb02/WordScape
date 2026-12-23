---
status: draft
updated: 2026-12-23
---

# Vai trò và phân quyền

Nguồn chuẩn cho vai trò, quyền chức năng và quyền trên từng nhóm tài nguyên. Quy tắc nghiệp vụ chi tiết nằm ở [business-rules.md](../business/business-rules.md).

## 1. Vai trò

| Mã vai trò | Tên hiển thị | Mô tả | Cách có tài khoản |
| ---------- | ------------ | ----- | ----------------- |
| `GUEST`    | Khách        | Chưa đăng nhập. Chỉ xem màn chào và onboarding giới thiệu, chưa dùng được camera hay tính năng học | Không cần tài khoản |
| `LEARNER`  | Người học    | Dùng app mobile: chụp ảnh khám phá từ, học theo ngữ cảnh, ôn tập, Daily Challenge, trò chơi hóa | Tự đăng ký bằng email + OTP, hoặc đăng nhập Google |
| `ADMIN`    | Quản trị viên | Dùng trang web quản trị: Dashboard, quản lý người dùng, cấu hình và thống kê AI. Một cấp duy nhất, toàn quyền trang quản trị | Tạo bằng script seed, email và mật khẩu lấy từ biến môi trường. Không tự đăng ký được |

`MODERATOR` và `SUPER_ADMIN` không có trong MVP.

## 2. Quyền chức năng

Không dùng. Mỗi vai trò có một bộ quyền cố định, không chia nhỏ.

## 3. Ma trận quyền trên tài nguyên

Ký hiệu: `C` tạo, `R` xem, `U` sửa, `D` xóa hoặc ẩn, `-` không có quyền, `*` có điều kiện.

| Nhóm tài nguyên | `GUEST` | `LEARNER` | `ADMIN` | Ràng buộc |
| --------------- | :-----: | :-------: | :-----: | --------- |
| Đăng ký tài khoản | `C` | `-` | `-` | Đăng ký bằng email hoặc Google |
| Hồ sơ cá nhân (tên hiển thị, ảnh đại diện) | `-` | `R U`\* | `R`\* | LEARNER chỉ xem, sửa hồ sơ của mình. ADMIN chỉ xem, trong danh sách và chi tiết người dùng |
| Trạng thái tài khoản (khóa, mở khóa) | `-` | `-` | `R U`\* | ADMIN khóa hoặc mở khóa LEARNER, không khóa được chính mình (BR-ADMIN-01) |
| Câu trả lời onboarding | `-` | `C R U`\* | `-` | Chỉ của chính mình |
| Lượt chụp ảnh và kết quả AI | `-` | `C R`\* | `-` | Chỉ của chính mình. Không giới hạn số lượt mỗi ngày, chỉ giới hạn số request mỗi phút (BR-SCAN-04) |
| Kho từ vựng cá nhân | `-` | `C R U D`\* | `-` | Chỉ của chính mình |
| Yêu thích, bộ sưu tập | `-` | `C R U D`\* | `-` | Chỉ của chính mình |
| Thẻ ôn tập và lịch FSRS | `-` | `R U`\* | `-` | Chỉ của chính mình. Thẻ sinh ra khi lưu từ, lịch chỉ đổi qua lượt ôn |
| Daily Challenge | `-` | `R U`\* | `-` | Chỉ của chính mình. Thử thách do hệ thống tạo mỗi ngày, LEARNER chỉ nộp bài |
| XP, streak, cấp độ, thành tựu | `-` | `R`\* | `-` | Chỉ xem của mình. Chỉ hệ thống cộng, không ai sửa tay |
| Cài đặt (ngôn ngữ, âm thanh, haptic, nhắc ôn) | `-` | `R U`\* | `-` | Chỉ của chính mình |
| Lịch sử hội thoại AI | `-` | `C R`\* | `-` | Chỉ của chính mình |
| Báo sai kết quả AI | `-` | `C`\* | `R`\* | LEARNER báo trên kết quả của chính mình. ADMIN chỉ xem số lượng trong thống kê AI |
| Thông báo | `-` | `R U`\* | `-` | Chỉ của chính mình. `U` là đánh dấu đã đọc |
| Số liệu Dashboard | `-` | `-` | `R` | Chỉ số liệu tổng hợp |
| Cấu hình AI (model cho từng tác vụ) | `-` | `-` | `R U` | |
| Thống kê dùng AI | `-` | `-` | `R` | |

## 4. Quy tắc sở hữu

- Mọi bản ghi học tập (hồ sơ, onboarding, lượt chụp, từ vựng, bộ sưu tập, thẻ ôn, challenge, XP, cài đặt) gắn với `userId`. Backend lấy `userId` từ token, không lấy từ body hay query.
- LEARNER truy cập bản ghi của người khác: trả `404` để không lộ việc bản ghi đó tồn tại.
- ADMIN không tự khóa chính mình. Thử khóa thì trả `409`.
- Tài khoản bị khóa:
  - không đăng nhập được;
  - phiên đang mở bị đăng xuất ngay ở lần gọi API kế tiếp, trả `401`;
  - dữ liệu giữ nguyên, mở khóa thì dùng lại bình thường.

## 5. Nguyên tắc thực thi

- Mọi kiểm tra quyền thực hiện ở Backend, cả vai trò lẫn quyền chức năng lẫn quyền sở hữu. Ẩn nút ở Frontend chỉ để giao diện gọn, không phải bảo mật.
- Chưa đăng nhập trả `401`, đã đăng nhập nhưng không đủ quyền trả `403`.
- Dữ liệu nhạy cảm không trả về cho người không có quyền, kể cả khi Frontend không hiển thị.
- Token của LEARNER không gọi được API quản trị. Token của ADMIN không dùng app mobile.

## Chưa chốt

- ADMIN xem được tới đâu khi mở chi tiết một LEARNER: chỉ thông tin tài khoản và số liệu tổng (số từ, XP, streak), hay cả danh sách từ và ảnh đã chụp.
- LEARNER có tự xóa tài khoản trong app không. Google Play và App Store yêu cầu điều này nếu app phát hành lên cửa hàng.
- Một email có được vừa là LEARNER vừa là ADMIN không. Bản nháp hiện giả định là không.
