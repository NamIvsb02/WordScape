---
status: draft
updated: 2026-12-23
---

# Enum và trạng thái

Nguồn chuẩn cho giá trị trạng thái, loại dữ liệu cố định và loại thông báo. Backend, Frontend, tài liệu API và test dùng đúng tên ở đây. Luồng chuyển trạng thái và điều kiện nằm ở [business-rules.md](business-rules.md).

## Quy ước đặt tên

- Giá trị enum viết tiếng Anh, `HOA_CÓ_GẠCH_DƯỚI`, ví dụ `IN_PROGRESS`. Lý do: khớp tên trạng thái của thư viện `ts-fsrs` và mã vai trò đã chốt.
- Tên enum viết `PascalCase`, ví dụ `UserStatus`.
- Chữ hiển thị cho người dùng lấy từ file dịch tiếng Việt và tiếng Anh, không hiển thị thẳng giá trị enum.

## Tài khoản

### UserRole

`GUEST` không lưu trong CSDL: đó là trạng thái chưa đăng nhập.

| Giá trị   | Ý nghĩa                        | Chuyển sang |
| --------- | ------------------------------ | ----------- |
| `LEARNER` | Người học, dùng app mobile      |             |
| `ADMIN`   | Quản trị viên, dùng web quản trị |             |

Vai trò không đổi qua lại trong MVP.

### UserStatus

| Giá trị                | Ý nghĩa                                                                  | Chuyển sang         |
| ---------------------- | ------------------------------------------------------------------------ | ------------------- |
| `PENDING_VERIFICATION` | Đã đăng ký bằng email, chưa nhập đúng OTP. Chưa dùng được tính năng học | `ACTIVE`            |
| `ACTIVE`               | Đang hoạt động                                                           | `LOCKED`            |
| `LOCKED`               | Bị ADMIN khóa. Không đăng nhập được, phiên đang mở bị đăng xuất          | `ACTIVE`            |

Đăng nhập Google tạo tài khoản ở `ACTIVE` luôn, bỏ qua OTP.

### AuthProvider

| Giá trị  | Ý nghĩa                      |
| -------- | ---------------------------- |
| `EMAIL`  | Đăng ký bằng email, mật khẩu |
| `GOOGLE` | Đăng nhập bằng Google        |

### OtpPurpose

| Giá trị          | Ý nghĩa                              |
| ---------------- | ------------------------------------ |
| `VERIFY_EMAIL`   | Xác minh email sau khi đăng ký       |
| `RESET_PASSWORD` | Quên mật khẩu, dùng lại màn OTP       |

## Hồ sơ học tập và cài đặt

### ProficiencyLevel

Chọn ở onboarding, đổi được trong Settings. Dùng để AI tạo nội dung đúng trình độ.

| Giá trị | Ý nghĩa                 |
| ------- | ----------------------- |
| `A1`    | Mới bắt đầu             |
| `A2`    | Sơ cấp                  |
| `B1`    | Trung cấp               |
| `B2`    | Trung cao cấp           |
| `C1`    | Cao cấp                 |
| `C2`    | Thành thạo              |

### LearningLanguage

| Giá trị | Ý nghĩa   |
| ------- | --------- |
| `EN`    | Tiếng Anh |

MVP chỉ có tiếng Anh, nên bước chọn ngôn ngữ học trong onboarding tự ẩn.

### UiLanguage

| Giá trị | Ý nghĩa    |
| ------- | ---------- |
| `VI`    | Tiếng Việt |
| `EN`    | Tiếng Anh  |

## Khám phá bằng camera

### ScanMode

| Giá trị     | Ý nghĩa                                         |
| ----------- | ----------------------------------------------- |
| `EXPLORE`   | Chụp tự do để khám phá từ                       |
| `CHALLENGE` | Chụp đồ vật được yêu cầu trong Daily Challenge |

### ScanStatus

| Giá trị      | Ý nghĩa                                                       | Chuyển sang                         |
| ------------ | ------------------------------------------------------------- | ----------------------------------- |
| `PROCESSING` | Đã gửi ảnh, AI đang phân tích                                 | `SUCCEEDED`, `NO_OBJECT`, `FAILED` |
| `SUCCEEDED`  | Nhận diện được ít nhất một đồ vật                             |                                     |
| `NO_OBJECT`  | AI chạy xong nhưng không nhận ra đồ vật nào                   |                                     |
| `FAILED`     | Lỗi hoặc quá thời gian chờ. Người dùng bấm thử lại thì tạo lượt mới |                               |

## Ôn tập FSRS

### CardState

Dùng đúng 4 trạng thái của `ts-fsrs`. Đây cũng là tiến độ của từ hiển thị trong kho từ.

| Giá trị      | Ý nghĩa                     | Chuyển sang              |
| ------------ | --------------------------- | ------------------------ |
| `NEW`        | Mới lưu, chưa ôn lần nào     | `LEARNING`, `REVIEW`     |
| `LEARNING`   | Đang học lần đầu             | `LEARNING`, `REVIEW`     |
| `REVIEW`     | Đã nhớ, ôn theo lịch          | `REVIEW`, `RELEARNING`   |
| `RELEARNING` | Quên sau khi đã nhớ, học lại | `RELEARNING`, `REVIEW`   |

Chuyển trạng thái do `ts-fsrs` tính từ `ReviewRating`, không sửa tay.

### ReviewRating

| Giá trị | Ý nghĩa  |
| ------- | -------- |
| `AGAIN` | Không nhớ |
| `HARD`  | Khó nhớ   |
| `GOOD`  | Nhớ được  |
| `EASY`  | Dễ nhớ    |

### ReviewType

| Giá trị      | Ý nghĩa              |
| ------------ | -------------------- |
| `FLASHCARD`  | Lật thẻ ghi nhớ       |
| `IMAGE_QUIZ` | Nhìn hình và chọn từ |

Bốn dạng còn lại (`LISTENING_QUIZ`, `FILL_IN_THE_BLANK`, `WORD_MATCHING`, `SENTENCE_BUILDING`) thêm sau MVP, khi người dùng yêu cầu.

## Daily Goals và Daily Challenge

### DailyGoalType

| Giá trị              | Ý nghĩa                    |
| -------------------- | -------------------------- |
| `DISCOVER_WORDS` | Lưu đủ số từ mới trong ngày |
| `REVIEW_WORDS`   | Ôn đủ số thẻ trong ngày     |

Daily Challenge không phải một mục của Daily Goals.

### DailyGoalLevel

Mức chọn ở onboarding hoặc Settings. Số từ mới và số thẻ ôn của từng mức nằm trong cấu hình.

| Giá trị     | Ý nghĩa    |
| ----------- | ---------- |
| `LIGHT`     | Nhẹ nhàng  |
| `REGULAR`   | Vừa phải   |
| `DEDICATED` | Chuyên cần |

### ChallengeStatus

Trạng thái thử thách của một người trong một ngày, tính theo múi giờ của người đó.

| Giá trị       | Ý nghĩa                                   | Chuyển sang              |
| ------------- | ----------------------------------------- | ------------------------ |
| `IN_PROGRESS` | Đã tạo trong ngày, chưa tìm đủ đồ vật     | `COMPLETED`, `EXPIRED`   |
| `COMPLETED`   | Đã xác minh đủ đồ vật                     |                          |
| `EXPIRED`     | Qua nửa đêm mà chưa xong                  |                          |

### ChallengeItemStatus

| Giá trị   | Ý nghĩa                              | Chuyển sang |
| --------- | ------------------------------------ | ----------- |
| `PENDING` | Chưa tìm thấy                        | `FOUND`     |
| `FOUND`   | Đã có ảnh được AI xác minh đúng      |             |

### SubmissionResult

Kết quả một lần chụp để nộp cho một đồ vật trong challenge.

| Giá trị       | Ý nghĩa                                   |
| ------------- | ----------------------------------------- |
| `MATCHED`     | AI xác nhận ảnh có đúng đồ vật được yêu cầu |
| `NOT_MATCHED` | Ảnh không có đồ vật được yêu cầu            |
| `ERROR`       | Lỗi hoặc quá thời gian chờ, được thử lại    |

## AI

### AiTask

Mỗi tác vụ được ADMIN chọn model riêng.

| Giá trị                  | Ý nghĩa                                          |
| ------------------------ | ------------------------------------------------ |
| `OBJECT_DETECTION`       | Nhận diện đồ vật trong ảnh khám phá               |
| `WORD_CONTENT`           | Sinh phát âm, nghĩa, ví dụ, từ liên quan cho một từ |
| `CONVERSATION`           | Học thêm với AI: hội thoại, giải thích, đặt câu  |
| `CHALLENGE_VERIFICATION` | Xác minh ảnh nộp cho Daily Challenge              |

## Loại thông báo

Mỗi loại gửi cả thông báo đẩy và lưu vào danh sách trong app. Người học bật hoặc tắt từng loại trong Settings.

| Mã loại                | Khi nào tạo                                         | Người nhận |
| ---------------------- | --------------------------------------------------- | ---------- |
| `REVIEW_DUE`           | Có thẻ tới hạn ôn                                   | LEARNER đó |
| `DAILY_CHALLENGE`      | Sắp hết ngày mà challenge hôm nay chưa `COMPLETED`, kể cả khi người học chưa mở challenge | LEARNER đó |
| `STREAK_AT_RISK`       | Sắp hết ngày mà chưa có hoạt động giữ streak         | LEARNER đó |
| `STREAK_FREEZE_USED`   | Hệ thống tự dùng Streak Freeze để giữ streak         | LEARNER đó |
| `ACHIEVEMENT_UNLOCKED` | Mở khóa thành tựu hoặc huy hiệu                      | LEARNER đó |
| `LEVEL_UP`             | Lên cấp                                             | LEARNER đó |

## Chưa chốt

- Danh sách mục đích học tập ở onboarding, ví dụ du lịch, công việc, thi cử, giao tiếp hằng ngày.
- Thang trình độ có đủ 6 mức `A1` đến `C2` không, hay gộp còn 3 mức cho người mới dễ chọn.
- `XpSource`, tức những hoạt động nào được cộng XP: chốt ở nhóm quy tắc nghiệp vụ.
- Giờ gửi `REVIEW_DUE`, `DAILY_CHALLENGE`, `STREAK_AT_RISK` trong ngày, và có cho người học tự chọn giờ nhắc không.
