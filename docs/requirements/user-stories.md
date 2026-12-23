---
status: draft
updated: 2026-12-23
---

# User stories và tiêu chí chấp nhận

Yêu cầu nhìn từ phía người dùng. Mỗi story viết theo chuẩn INVEST: độc lập, thương lượng được, có giá trị, ước lượng được, đủ nhỏ, kiểm thử được. Tiêu chí chấp nhận viết bằng Gherkin để chuyển thẳng thành test.

<!--
Hướng dẫn điền:
- Mã story US-<số>, nhóm theo module hoặc theo vai trò.
- Vai trò khớp tên mã trong docs/architecture/rbac-matrix.md.
- Tiêu chí chấp nhận giữ từ khóa Gherkin tiếng Anh Given, When, Then, And, But để công cụ test đọc được; nội dung viết tiếng Việt.
- Mỗi story có ít nhất một kịch bản thành công và một kịch bản bị chặn hoặc lỗi.
- Ghi mã quy tắc BR-... mà story dựa vào, để khi quy tắc đổi biết story nào phải sửa.
- Mức ưu tiên: P0 bắt buộc cho MVP, P1 nên có, P2 làm sau.
-->

## Danh sách story

Danh sách tiêu đề đã duyệt ngày 23/12/2026. Chi tiết và tiêu chí chấp nhận ở mục "Chi tiết story".

| Mã | Vai trò | Tiêu đề | Ưu tiên | Quy tắc |
| --- | --- | --- | :-: | --- |
| US-01 | `GUEST` | Đăng ký bằng email và xác minh OTP | P0 | BR-AUTH-01..04 |
| US-02 | `GUEST` | Đăng nhập bằng email và mật khẩu | P0 | BR-AUTH-04, 07 |
| US-03 | `GUEST` | Đăng nhập bằng Google | P0 | BR-AUTH-05 |
| US-04 | `GUEST` | Quên và đặt lại mật khẩu | P0 | BR-AUTH-03, 06 |
| US-05 | `LEARNER` | Giữ phiên đăng nhập và đăng xuất | P0 | BR-AUTH-07 |
| US-06 | `LEARNER` | Hoàn thành onboarding | P0 | BR-ONB-01..03 |
| US-07 | `LEARNER` | Chụp hoặc chọn ảnh để khám phá từ | P0 | BR-SCAN-01..04, 06 |
| US-08 | `LEARNER` | Xem đồ vật được nhận diện trên ảnh và chọn một đồ vật | P0 | BR-SCAN-03, 07 |
| US-09 | `LEARNER` | Xem chi tiết từ do AI sinh: phát âm, nghĩa, ví dụ, từ liên quan | P0 | BR-AI-01, 02, BR-CHUNG-05 |
| US-10 | `LEARNER` | Xem lại lịch sử khám phá | P1 | BR-SCAN-05 |
| US-11 | `LEARNER` | Học thêm với AI: đặt câu, hội thoại, giải thích | P0 | BR-AI-01, 02, 06 |
| US-12 | `LEARNER` | Báo kết quả AI sai | P0 | BR-AI-05 |
| US-13 | `LEARNER` | Lưu từ vào kho cá nhân | P0 | BR-VOCAB-02, 03, BR-SCAN-05 |
| US-14 | `LEARNER` | Xem, tìm kiếm và xóa từ trong kho | P0 | BR-VOCAB-01, 04 |
| US-15 | `LEARNER` | Đánh dấu từ yêu thích | P1 | BR-VOCAB-01 |
| US-16 | `LEARNER` | Tạo và quản lý bộ sưu tập từ | P1 | BR-VOCAB-05 |
| US-17 | `LEARNER` | Ôn từ bằng Flashcard | P0 | BR-REVIEW-01, 02, 05, 07 |
| US-18 | `LEARNER` | Ôn từ bằng Image Quiz | P0 | BR-REVIEW-01, 03..05 |
| US-19 | `LEARNER` | Xem kết quả sau phiên ôn | P0 | BR-REVIEW-06, 07 |
| US-20 | `LEARNER` | Theo dõi Daily Goals trên Home | P0 | BR-GOAL-01, 02, 03, BR-CHUNG-02, BR-UI-01 |
| US-21 | `LEARNER` | Nhận Daily Challenge 3 đồ vật | P0 | BR-CHAL-01, 02 |
| US-22 | `LEARNER` | Chụp ảnh nộp challenge và được AI xác minh | P0 | BR-CHAL-03..05, BR-SCAN-02 |
| US-23 | `LEARNER` | Nhận XP, lên cấp và danh hiệu | P0 | BR-GAME-01..03, BR-CHUNG-02 |
| US-24 | `LEARNER` | Giữ streak và dùng Streak Freeze | P0 | BR-GAME-04..08 |
| US-25 | `LEARNER` | Mở khóa thành tựu và huy hiệu | P1 | BR-GAME-09 |
| US-26 | `LEARNER` | Nhận thông báo đẩy nhắc ôn, challenge, streak | P0 | BR-NOTI-01..04 |
| US-27 | `LEARNER` | Xem danh sách thông báo và đánh dấu đã đọc | P0 | BR-NOTI-01 |
| US-28 | `LEARNER` | Xem hồ sơ: XP, cấp, streak, lịch hoạt động, thành tựu | P0 | BR-GAME-02, 04 |
| US-29 | `LEARNER` | Đổi cài đặt: trình độ, mục tiêu, ngôn ngữ giao diện, âm thanh, haptic, loại thông báo | P0 | BR-ONB-03, BR-GOAL-02, BR-NOTI-02, BR-UI-02, 03 |
| US-30 | `ADMIN` | Đăng nhập web quản trị | P0 | BR-AUTH-08 |
| US-31 | `ADMIN` | Xem Dashboard tổng quan | P0 | BR-ADMIN-02 |
| US-32 | `ADMIN` | Tìm người dùng, khóa và mở khóa tài khoản | P0 | BR-ADMIN-01, BR-AUTH-07 |
| US-33 | `ADMIN` | Chọn model AI cho từng tác vụ | P0 | BR-AI-03 |
| US-34 | `ADMIN` | Xem thống kê dùng AI | P0 | BR-AI-04, BR-ADMIN-03 |

## Chi tiết story

### Tài khoản và onboarding

#### US-01: Đăng ký bằng email và xác minh OTP

- **Là:** `GUEST`
- **Tôi muốn:** đăng ký bằng email, mật khẩu và xác minh bằng mã OTP
- **Để:** có tài khoản lưu tiến độ học
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AUTH-01, BR-AUTH-02, BR-AUTH-03, BR-AUTH-04

```gherkin
Scenario: Đăng ký và xác minh thành công
  Given email "an@example.com" chưa có trong hệ thống
  When khách đăng ký với email đó và mật khẩu hợp lệ
  Then tài khoản được tạo ở trạng thái PENDING_VERIFICATION
  And hệ thống gửi OTP 6 chữ số với mục đích VERIFY_EMAIL tới email đó
  When khách nhập đúng OTP còn hạn
  Then tài khoản chuyển sang ACTIVE với vai trò LEARNER
  And app chuyển tới onboarding

Scenario: Email đã được dùng
  Given email "an@example.com" đã có tài khoản
  When khách đăng ký lại với "AN@example.com"
  Then hệ thống trả 409 và báo email đã được sử dụng

Scenario: Nhập sai OTP
  Given tài khoản đang PENDING_VERIFICATION
  When khách nhập OTP sai
  Then hệ thống trả 400 và tài khoản vẫn PENDING_VERIFICATION

Scenario: OTP hết hạn
  Given OTP đã quá hạn dùng
  When khách nhập đúng mã đó
  Then hệ thống trả 400 và tài khoản vẫn PENDING_VERIFICATION

Scenario: Nhập sai quá số lần cho phép
  Given khách đã nhập sai OTP tới giới hạn trong cấu hình
  When khách nhập thêm một lần, kể cả mã đúng
  Then hệ thống trả 400, OTP đó hết hiệu lực và khách phải yêu cầu gửi lại

Scenario: Đăng ký lại khi chưa xác minh
  Given email "an@example.com" có tài khoản PENDING_VERIFICATION
  When khách đăng ký lại với email đó và mật khẩu mới
  Then hệ thống cập nhật mật khẩu mới, gửi OTP mới và không trả 409

Scenario: Gửi lại OTP
  Given đã qua thời gian chờ gửi lại
  When khách bấm gửi lại OTP
  Then hệ thống gửi OTP mới và OTP cũ hết hiệu lực
```

#### US-02: Đăng nhập bằng email và mật khẩu

- **Là:** `GUEST`
- **Tôi muốn:** đăng nhập bằng email và mật khẩu
- **Để:** tiếp tục học trên tài khoản của mình
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AUTH-04, BR-AUTH-07, BR-AUTH-08

```gherkin
Scenario: Đăng nhập thành công
  Given tài khoản LEARNER ACTIVE với email và mật khẩu đúng
  When khách đăng nhập
  Then hệ thống cấp phiên đăng nhập và app vào Home

Scenario: Sai email hoặc mật khẩu
  When khách đăng nhập với mật khẩu sai
  Then hệ thống trả 401 với cùng một thông báo cho cả sai email lẫn sai mật khẩu

Scenario: Tài khoản chưa xác minh
  Given tài khoản đang PENDING_VERIFICATION
  When khách đăng nhập đúng mật khẩu
  Then app chuyển tới màn nhập OTP và chưa vào được tính năng học

Scenario: Tài khoản bị khóa
  Given tài khoản đang LOCKED
  When khách đăng nhập đúng mật khẩu
  Then hệ thống trả 403 và báo tài khoản đã bị khóa

Scenario: Tài khoản ADMIN đăng nhập app học
  Given tài khoản có vai trò ADMIN
  When đăng nhập trên app mobile
  Then hệ thống trả 403
```

#### US-03: Đăng nhập bằng Google

- **Là:** `GUEST`
- **Tôi muốn:** đăng nhập bằng tài khoản Google
- **Để:** vào app nhanh mà không cần mật khẩu và OTP
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AUTH-05

```gherkin
Scenario: Đăng nhập Google lần đầu
  Given email Google chưa có trong hệ thống
  When khách chọn đăng nhập bằng Google và cho phép
  Then hệ thống tạo tài khoản LEARNER ACTIVE với AuthProvider GOOGLE
  And app chuyển tới onboarding

Scenario: Đăng nhập Google lần sau
  Given đã có tài khoản tạo bằng Google
  When đăng nhập lại bằng Google
  Then app vào Home

Scenario: Email Google đã đăng ký bằng mật khẩu
  Given email "an@gmail.com" đã có tài khoản với AuthProvider EMAIL
  When khách đăng nhập Google bằng "an@gmail.com"
  Then hệ thống trả 409 "Email đã được sử dụng"
  And không tạo tài khoản mới, không gộp tài khoản

Scenario: Token Google không hợp lệ
  When app gửi token Google sai hoặc hết hạn
  Then hệ thống trả 401
```

#### US-04: Quên và đặt lại mật khẩu

- **Là:** `GUEST`
- **Tôi muốn:** đặt lại mật khẩu bằng OTP gửi về email
- **Để:** lấy lại tài khoản khi quên mật khẩu
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AUTH-03, BR-AUTH-06

```gherkin
Scenario: Đặt lại mật khẩu thành công
  Given tài khoản ACTIVE với email "an@example.com"
  When khách yêu cầu quên mật khẩu với email đó
  Then hệ thống gửi OTP với mục đích RESET_PASSWORD
  When khách nhập đúng OTP và mật khẩu mới hợp lệ
  Then mật khẩu được đổi
  And mọi phiên đang mở của tài khoản bị đăng xuất

Scenario: Email không tồn tại
  When khách yêu cầu quên mật khẩu với email chưa đăng ký
  Then hệ thống trả cùng thông báo như khi email tồn tại
  And không gửi email nào

Scenario: Tài khoản Google bấm quên mật khẩu
  Given email "an@gmail.com" thuộc tài khoản GOOGLE
  When khách yêu cầu quên mật khẩu với email đó
  Then hệ thống trả cùng thông báo như mọi trường hợp và không gửi OTP

Scenario: OTP sai
  When khách nhập OTP sai
  Then hệ thống trả 400 và mật khẩu không đổi
```

#### US-05: Giữ phiên đăng nhập và đăng xuất

- **Là:** `LEARNER`
- **Tôi muốn:** mở app là vào luôn, và đăng xuất khi cần
- **Để:** không phải đăng nhập lại mỗi lần
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AUTH-07

```gherkin
Scenario: Mở lại app khi phiên còn hạn
  Given người học đã đăng nhập và phiên còn hạn
  When mở lại app
  Then app vào thẳng Home

Scenario: Đăng xuất
  When người học bấm đăng xuất
  Then phiên trên máy bị xóa và phiên đó không gọi được API nữa

Scenario: Bị khóa khi đang dùng
  Given người học đang dùng app
  And ADMIN vừa khóa tài khoản
  When app gọi API kế tiếp
  Then hệ thống trả 401 và app quay về màn đăng nhập
```

#### US-06: Hoàn thành onboarding

- **Là:** `LEARNER`
- **Tôi muốn:** chọn trình độ, mục đích học, mục tiêu hằng ngày và thử chụp ảnh đầu tiên
- **Để:** app gợi ý nội dung đúng với tôi
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-ONB-01, BR-ONB-02, BR-ONB-03

```gherkin
Scenario: Hoàn thành onboarding
  Given người học mới đăng ký và chưa onboarding
  When chọn trình độ A2, một mục đích học và một mức mục tiêu hằng ngày
  And hoàn thành bước thử camera
  Then hồ sơ học tập được lưu và app vào Home

Scenario: Bỏ qua bước thử camera
  When người học bỏ qua bước thử camera
  Then onboarding vẫn hoàn thành và app không xin quyền camera

Scenario: Thoát giữa chừng
  Given người học đã chọn trình độ rồi thoát app
  When mở lại app
  Then app đưa về bước còn dở của onboarding

Scenario: Bước chọn ngôn ngữ học
  Given chỉ có ngôn ngữ học EN đang bật
  Then onboarding không hiện bước chọn ngôn ngữ học
```

### Khám phá bằng camera và AI

#### US-07: Chụp hoặc chọn ảnh để khám phá từ

- **Là:** `LEARNER`
- **Tôi muốn:** chụp ảnh hoặc chọn ảnh trong thư viện để AI nhận diện đồ vật
- **Để:** học từ vựng từ những gì quanh mình
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-SCAN-01, BR-SCAN-02, BR-SCAN-03, BR-SCAN-04, BR-SCAN-06

```gherkin
Scenario: Chụp và phân tích thành công
  Given người học ở chế độ EXPLORE và đã cấp quyền camera
  When chụp một ảnh có cái cốc, xem trước và bấm gửi
  Then app nén ảnh và gửi lên Backend
  And lượt chụp ở PROCESSING, app hiện trạng thái đang phân tích
  And khi AI xong, lượt chụp chuyển sang SUCCEEDED

Scenario: Chọn ảnh từ thư viện
  Given người học ở chế độ EXPLORE
  When chọn một ảnh từ thư viện
  Then ảnh được gửi đi phân tích như ảnh chụp

Scenario: Không nhận ra đồ vật
  When AI không nhận ra đồ vật nào
  Then lượt chụp ở NO_OBJECT và app gợi ý chụp lại

Scenario: AI trả lỗi
  When nhà cung cấp AI trả lỗi
  Then lượt chụp ở FAILED và app hiện nút thử lại

Scenario: Quá thời gian chờ
  Given lượt chụp ở PROCESSING
  When quá thời gian chờ trong cấu hình mà chưa có kết quả
  Then lượt chụp chuyển sang FAILED và app hiện nút thử lại

Scenario: Cắt ảnh trước khi gửi
  Given người học đang xem trước ảnh vừa chụp
  When cắt ảnh chỉ còn cái cốc rồi bấm gửi
  Then ảnh gửi lên là ảnh đã cắt

Scenario: Gửi quá nhanh
  When người học gửi vượt giới hạn số request mỗi phút
  Then hệ thống trả 429

Scenario: Chưa cấp quyền camera
  Given người học từ chối quyền camera
  When mở màn camera
  Then app giải thích lý do cần quyền và vẫn cho chọn ảnh từ thư viện
```

#### US-08: Xem đồ vật được nhận diện và chọn một đồ vật

- **Là:** `LEARNER`
- **Tôi muốn:** thấy các đồ vật AI nhận ra được đánh dấu trên ảnh
- **Để:** chọn đồ vật muốn học
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-SCAN-03, BR-SCAN-07

```gherkin
Scenario: Hiện đồ vật có tọa độ
  Given lượt chụp SUCCEEDED nhận ra "cup" và "table" kèm tọa độ
  When app mở kết quả
  Then app hiện ảnh gốc với khung trên từng đồ vật

Scenario: Chọn một đồ vật
  Given app đang hiện kết quả có "cup"
  When người học chạm vào "cup"
  Then app mở chi tiết từ "cup"

Scenario: AI không trả tọa độ
  Given lượt chụp SUCCEEDED nhận ra "cup" nhưng không có tọa độ tin cậy
  When app mở kết quả
  Then app hiện danh sách từ nhận ra, không vẽ khung và không báo lỗi

Scenario: Xem lượt chụp của người khác
  When người học gọi API lấy lượt chụp của người khác
  Then hệ thống trả 404
```

#### US-09: Xem chi tiết từ do AI sinh

- **Là:** `LEARNER`
- **Tôi muốn:** xem phát âm, nghĩa, loại từ, định nghĩa, câu ví dụ có dịch và từ liên quan
- **Để:** hiểu từ trước khi lưu
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AI-01, BR-AI-02, BR-CHUNG-05

```gherkin
Scenario: Xem chi tiết từ
  Given người học trình độ A2 chọn từ "cup"
  When app tải chi tiết từ
  Then hiện phát âm, nghĩa tiếng Việt, loại từ, định nghĩa, câu ví dụ kèm bản dịch và từ liên quan
  And câu ví dụ ở mức phù hợp trình độ A2

Scenario: AI sai cấu trúc rồi thử lại được
  Given lần gọi AI đầu tiên trả nội dung không khớp schema
  And lần thử lại trả đúng schema
  When app tải chi tiết từ
  Then app hiện chi tiết từ bình thường

Scenario: AI sai cấu trúc sau mọi lần thử lại
  Given mọi lần gọi AI trong giới hạn thử lại đều trả sai schema
  When app tải chi tiết từ
  Then Backend trả lỗi, app hiện thông báo và nút thử lại
  And không có nội dung sai cấu trúc nào hiện ra màn hình
```

#### US-10: Xem lại lịch sử khám phá

- **Là:** `LEARNER`
- **Tôi muốn:** xem lại các ảnh đã khám phá
- **Để:** nhớ lại bối cảnh học từ
- **Ưu tiên:** P1
- **Quy tắc liên quan:** BR-SCAN-05

```gherkin
Scenario: Xem lịch sử
  Given người học có lượt EXPLORE đã lưu từ "cup"
  When mở lịch sử khám phá
  Then thấy ảnh đó cùng danh sách từ đã lưu từ ảnh

Scenario: Lượt không lưu từ nào
  Given lượt chụp EXPLORE không có từ nào được lưu
  When mở lịch sử khám phá
  Then vẫn thấy ảnh của lượt đó, danh sách từ đã lưu để trống
```

#### US-11: Học thêm với AI

- **Là:** `LEARNER`
- **Tôi muốn:** nhờ AI đặt câu, tạo hội thoại, giải thích cách dùng hoặc phân biệt từ
- **Để:** hiểu từ trong tình huống thực tế
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AI-01, BR-AI-02, BR-AI-06

```gherkin
Scenario: Dùng câu hỏi gợi ý
  Given người học đang xem từ "coffee"
  When chọn gợi ý "Tạo hội thoại gọi cà phê"
  Then AI trả một đoạn hội thoại ngắn phù hợp trình độ người học
  And đoạn hội thoại được lưu vào lịch sử hội thoại của từ

Scenario: Nhập câu hỏi tự do
  When người học hỏi "coffee và café khác nhau thế nào?"
  Then AI trả lời giải thích

Scenario: Câu hỏi ngoài phạm vi học tiếng Anh
  When người học yêu cầu AI viết code
  Then AI từ chối nhẹ nhàng và gợi ý quay lại việc học từ
```

#### US-12: Báo kết quả AI sai

- **Là:** `LEARNER`
- **Tôi muốn:** báo khi AI nhận diện sai hoặc nội dung từ sai
- **Để:** giúp hệ thống cải thiện
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AI-05

```gherkin
Scenario: Báo sai nhận diện
  Given AI nhận nhầm cái cốc thành "bowl"
  When người học bấm "Báo sai" trên kết quả đó
  Then hệ thống lưu báo cáo kèm lượt gọi AI liên quan
  And app báo đã ghi nhận

Scenario: Báo trùng
  Given người học đã báo sai kết quả này
  When bấm "Báo sai" lần nữa
  Then hệ thống không tạo báo cáo thứ hai
```

### Kho từ vựng

#### US-13: Lưu từ vào kho cá nhân

- **Là:** `LEARNER`
- **Tôi muốn:** lưu từ đang xem vào kho
- **Để:** ôn lại sau
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-VOCAB-02, BR-VOCAB-03, BR-SCAN-05, BR-GAME-01

```gherkin
Scenario: Lưu từ mới
  Given kho chưa có từ "cup" với nghĩa "cái cốc"
  When người học bấm lưu
  Then từ được thêm vào kho kèm ảnh đã nén của lượt chụp
  And một thẻ ôn được tạo ở CardState NEW
  And người học được cộng XP cho hoạt động lưu từ

Scenario: Lưu trùng
  Given kho đã có "cup", danh từ, nghĩa "cái cốc"
  When app gửi lưu "Cup", danh từ, nghĩa " Cái cốc "
  Then hệ thống trả 409 và app mở từ đã có
  And không cộng XP

Scenario: Hiện nghĩa đã có trước khi lưu
  Given kho đã có "cup", danh từ, nghĩa "cái cốc"
  When người học bấm lưu "cup", danh từ, nghĩa "cốc uống nước"
  Then app hiện nghĩa "cái cốc" đã lưu với hai lựa chọn "Mở từ đã có" và "Lưu nghĩa mới"

Scenario: Cùng từ khác nghĩa
  Given kho đã có "bank", danh từ, nghĩa "ngân hàng"
  When người học chọn "Lưu nghĩa mới" cho "bank", danh từ, nghĩa "bờ sông"
  Then từ được lưu thành mục riêng
```

#### US-14: Xem, tìm kiếm và xóa từ trong kho

- **Là:** `LEARNER`
- **Tôi muốn:** xem danh sách từ, tìm theo chữ và xóa từ không cần
- **Để:** quản lý kho từ gọn gàng
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-VOCAB-01, BR-VOCAB-04

```gherkin
Scenario: Lọc theo trạng thái ghi nhớ
  Given kho có "cup" ở NEW và "table" ở REVIEW
  When người học lọc theo REVIEW
  Then danh sách chỉ hiện "table"

Scenario: Tìm từ
  Given kho có "cup", "cupboard" và "table"
  When người học tìm "cup"
  Then danh sách hiện "cup" và "cupboard" kèm tiến độ CardState của từng từ

Scenario: Xóa từ
  Given từ "cup" có trong yêu thích và một bộ sưu tập
  When người học xóa "cup"
  Then từ, thẻ ôn và lịch sử ôn bị xóa
  And từ biến mất khỏi yêu thích và bộ sưu tập
  And tổng XP không đổi

Scenario: Xóa từ đang có trong challenge hôm nay
  Given "cup" là đồ vật PENDING trong challenge hôm nay
  When người học xóa "cup" khỏi kho
  Then challenge vẫn yêu cầu tìm "cup" và vẫn nộp ảnh được

Scenario: Xóa từ của người khác
  When người học gọi API xóa từ thuộc người khác
  Then hệ thống trả 404
```

#### US-15: Đánh dấu từ yêu thích

- **Là:** `LEARNER`
- **Tôi muốn:** đánh dấu và bỏ đánh dấu từ yêu thích
- **Để:** tìm nhanh những từ quan trọng
- **Ưu tiên:** P1
- **Quy tắc liên quan:** BR-VOCAB-01

```gherkin
Scenario: Đánh dấu yêu thích
  When người học bấm biểu tượng yêu thích ở từ "cup"
  Then "cup" xuất hiện ở tab Favorites

Scenario: Bỏ yêu thích
  Given "cup" đang là yêu thích
  When người học bấm lại biểu tượng
  Then "cup" không còn ở tab Favorites nhưng vẫn ở All Words
```

#### US-16: Tạo và quản lý bộ sưu tập từ

- **Là:** `LEARNER`
- **Tôi muốn:** gom từ thành bộ sưu tập theo chủ đề
- **Để:** học theo nhóm
- **Ưu tiên:** P1
- **Quy tắc liên quan:** BR-VOCAB-05

```gherkin
Scenario: Tạo bộ sưu tập và thêm từ
  When người học tạo bộ sưu tập "Nhà bếp" và thêm "cup", "plate"
  Then bộ sưu tập hiện 2 từ

Scenario: Tên trùng
  Given người học đã có bộ sưu tập "Nhà bếp"
  When tạo bộ sưu tập khác cũng tên "Nhà bếp"
  Then hệ thống trả 409

Scenario: Xóa bộ sưu tập
  When người học xóa bộ sưu tập "Nhà bếp"
  Then bộ sưu tập biến mất và "cup", "plate" vẫn còn trong kho
```

### Ôn tập

#### US-17: Ôn từ bằng Flashcard

- **Là:** `LEARNER`
- **Tôi muốn:** lật thẻ và tự chấm mức nhớ
- **Để:** ôn đúng lúc sắp quên
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-REVIEW-01, BR-REVIEW-02, BR-REVIEW-05, BR-REVIEW-07

```gherkin
Scenario: Chấm một thẻ
  Given người học có thẻ "cup" tới hạn ôn
  When bấm "Ôn ngay", lật thẻ và chọn GOOD
  Then Backend tính lại lịch bằng ts-fsrs và lưu hạn ôn mới
  And lượt ôn được ghi vào lịch sử ôn

Scenario: Phiên tối đa N thẻ
  Given có 25 thẻ tới hạn và N trong cấu hình là 10
  When người học bấm "Ôn ngay"
  Then phiên gồm 10 thẻ có hạn sớm nhất

Scenario: Không có thẻ tới hạn
  Given không có thẻ nào tới hạn
  When người học mở ôn tập
  Then app báo đã ôn xong hôm nay và gợi ý khám phá từ mới

Scenario: Gửi lại cùng một câu
  Given câu của thẻ "cup" trong phiên này đã được chấm
  When app gửi lại kết quả của câu đó
  Then hệ thống không tính thêm lần nữa
```

#### US-18: Ôn từ bằng Image Quiz

- **Là:** `LEARNER`
- **Tôi muốn:** nhìn ảnh mình đã chụp và chọn đúng từ
- **Để:** nhớ từ gắn với hình ảnh thật
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-REVIEW-01, BR-REVIEW-03, BR-REVIEW-04, BR-REVIEW-05

```gherkin
Scenario: Trả lời đúng trong ngưỡng
  Given thẻ "cup" có ảnh đã lưu và tới hạn ôn
  When người học chọn đúng "cup" trong ngưỡng giây
  Then thẻ được chấm GOOD

Scenario: Trả lời đúng nhưng chậm
  When người học chọn đúng sau ngưỡng giây
  Then thẻ được chấm HARD

Scenario: Trả lời sai
  When người học chọn sai
  Then thẻ được chấm AGAIN và app hiện đáp án đúng

Scenario: Đáp án nhiễu lấy từ kho
  Given kho có "cup", "plate", "chair", "lamp" và "cup" có ảnh
  When app hiện câu Image Quiz cho "cup"
  Then có 4 lựa chọn: "cup" và 3 từ khác lấy từ kho

Scenario: Kho không đủ đáp án nhiễu
  Given kho chỉ có "cup" và "plate"
  When app hiện câu Image Quiz cho "cup"
  Then 2 đáp án nhiễu còn thiếu lấy từ danh sách đồ vật seed sẵn

Scenario: Từ không có ảnh
  Given thẻ "idea" không có ảnh
  Then thẻ này được ôn bằng Flashcard thay cho Image Quiz
```

#### US-19: Xem kết quả sau phiên ôn

- **Là:** `LEARNER`
- **Tôi muốn:** thấy kết quả khi xong phiên ôn
- **Để:** biết mình tiến bộ thế nào
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-REVIEW-06, BR-REVIEW-07, BR-GAME-01

```gherkin
Scenario: Kết thúc phiên
  Given người học ôn xong 10 thẻ, đúng 8 sai 2
  Then app hiện 8 đúng, 2 sai, số XP nhận được và tiến độ
  And người học được cộng XP hoàn thành phiên ôn

Scenario: Thoát giữa phiên
  Given người học đã chấm 4 thẻ rồi thoát
  Then 4 thẻ đã chấm vẫn giữ lịch mới
  And không cộng XP hoàn thành phiên
```

### Daily Goals và Daily Challenge

#### US-20: Theo dõi Daily Goals trên Home

- **Là:** `LEARNER`
- **Tôi muốn:** thấy tiến độ mục tiêu hôm nay trên Home
- **Để:** biết còn phải làm gì
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-GOAL-01, BR-GOAL-02, BR-GOAL-03, BR-CHUNG-01, BR-CHUNG-02, BR-UI-01

```gherkin
Scenario: Nội dung Home
  When người học mở Home
  Then thấy streak, tiến độ Daily Goals, số thẻ tới hạn với nút "Ôn ngay", lối vào Daily Challenge và chuông thông báo

Scenario: Tiến độ tăng theo hoạt động
  Given mục tiêu DISCOVER_WORDS hôm nay là 5 từ và đã lưu 2 từ
  When người học lưu thêm 1 từ
  Then Home hiện 3/5

Scenario: Xong một mục
  When người học đạt đủ mục DISCOVER_WORDS nhưng REVIEW_WORDS chưa đủ
  Then mục DISCOVER_WORDS hiện đã xong và chưa cộng XP Daily Goals

Scenario: Xong cả hai mục
  When người học đạt đủ cả DISCOVER_WORDS và REVIEW_WORDS
  Then người học được cộng XP hoàn thành Daily Goals
  And làm thêm trong ngày không được cộng lần nữa

Scenario: Sang ngày mới
  Given đã qua nửa đêm theo múi giờ người học
  Then tiến độ mọi mục về 0

Scenario: Đổi mức mục tiêu trong ngày
  When người học đổi mức mục tiêu trong Settings
  Then mức mới áp dụng từ ngày mai
```

#### US-21: Nhận Daily Challenge 3 đồ vật

- **Là:** `LEARNER`
- **Tôi muốn:** nhận mỗi ngày 3 đồ vật cần tìm
- **Để:** dùng từ đã học trong đời thật
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-CHAL-01, BR-CHAL-02

```gherkin
Scenario: Mở challenge lần đầu trong ngày
  Given kho có ít nhất 3 từ chỉ đồ vật chụp được
  When người học mở Daily Challenge lần đầu hôm nay
  Then hệ thống tạo challenge IN_PROGRESS gồm 3 đồ vật lấy từ kho
  And ưu tiên từ có thẻ sắp tới hạn ôn
  And app hiện đồng hồ đếm ngược tới nửa đêm

Scenario: Kho chưa đủ từ
  Given kho chỉ có 1 từ chỉ đồ vật chụp được
  When mở challenge
  Then hệ thống bù 2 đồ vật từ danh sách seed sẵn

Scenario: Mở lại trong ngày
  Given hôm nay đã có challenge
  When người học mở lại
  Then app hiện đúng challenge đó, không tạo cái mới
```

#### US-22: Chụp ảnh nộp challenge và được AI xác minh

- **Là:** `LEARNER`
- **Tôi muốn:** chụp đồ vật được yêu cầu để AI xác nhận
- **Để:** hoàn thành thử thách và nhận thưởng
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-CHAL-03, BR-CHAL-04, BR-CHAL-05, BR-SCAN-02, BR-SCAN-05

```gherkin
Scenario: Ảnh đúng đồ vật
  Given đồ vật "cup" đang PENDING
  When người học chụp trực tiếp một cái cốc và nộp
  Then AI trả MATCHED, đồ vật chuyển sang FOUND
  And người học được cộng XP cho đồ vật đó
  And ảnh nộp được lưu ở bản đã nén

Scenario: Ảnh sai đồ vật
  When người học nộp ảnh không có cái cốc
  Then AI trả NOT_MATCHED và người học được thử lại

Scenario: Hoàn thành challenge
  Given 2 đồ vật đã FOUND
  When đồ vật thứ 3 được xác minh MATCHED
  Then challenge chuyển sang COMPLETED
  And người học được cộng XP hoàn thành challenge đúng một lần
  And mascot chạy hiệu ứng chúc mừng

Scenario: Không cho chọn ảnh thư viện
  Given người học ở chế độ CHALLENGE
  Then màn camera không có nút chọn ảnh từ thư viện

Scenario: Hết ngày chưa xong
  Given challenge còn đồ vật PENDING
  When qua nửa đêm theo múi giờ người học
  Then challenge chuyển sang EXPIRED và không nộp thêm được

Scenario: Nộp lại sau khi hoàn thành
  Given challenge đã COMPLETED
  When app gửi thêm ảnh nộp
  Then hệ thống trả 409 và không cộng XP
```

### Trò chơi hóa

#### US-23: Nhận XP, lên cấp và danh hiệu

- **Là:** `LEARNER`
- **Tôi muốn:** nhận XP khi học và lên cấp
- **Để:** có động lực học tiếp
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-GAME-01, BR-GAME-02, BR-GAME-03, BR-CHUNG-02, BR-CHUNG-04

```gherkin
Scenario: Cộng XP
  When người học làm một hoạt động có XP
  Then một giao dịch XP được ghi kèm nguồn và tổng XP tăng đúng số điểm trong cấu hình

Scenario: Lên cấp
  Given tổng XP còn thiếu 5 điểm để lên cấp kế tiếp
  When người học nhận 10 XP
  Then cấp độ tăng 1 và danh hiệu đổi theo cấp mới
  And hệ thống tạo thông báo LEVEL_UP
  And app chạy hiệu ứng chúc mừng

Scenario: Không sửa XP qua API hồ sơ
  When app gửi cập nhật hồ sơ kèm trường tổng XP
  Then hệ thống trả 400 và tổng XP không đổi
```

#### US-24: Giữ streak và dùng Streak Freeze

- **Là:** `LEARNER`
- **Tôi muốn:** giữ chuỗi ngày học liên tục, có Freeze bảo vệ khi lỡ một ngày
- **Để:** tạo thói quen học mỗi ngày
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-GAME-04, BR-GAME-05, BR-GAME-06, BR-GAME-07, BR-GAME-08

```gherkin
Scenario: Tăng streak
  Given streak là 3 và hôm qua là ngày hợp lệ
  When hôm nay người học hoàn thành 1 phiên ôn
  Then streak thành 4
  And lưu thêm từ trong cùng ngày không làm streak tăng nữa

Scenario: Chỉ mở app
  When người học chỉ mở app rồi thoát
  Then hôm nay không phải ngày hợp lệ

Scenario: Nhận Freeze
  Given người học có 0 Freeze
  When streak đạt 7 ngày
  Then người học được cộng 1 Freeze

Scenario: Không vượt quá 2 Freeze
  Given người học đang có 2 Freeze
  When streak đạt thêm một mốc 7 ngày
  Then số Freeze vẫn là 2

Scenario: Freeze tự đóng băng streak
  Given streak là 10, có 1 Freeze, và hôm qua bỏ lỡ
  When hôm nay người học mở app
  Then 1 Freeze đã được dùng cho hôm qua, streak vẫn là 10 và hiện ngọn lửa đóng băng
  And hệ thống tạo thông báo STREAK_FREEZE_USED

Scenario: Phá băng khi học lại
  Given streak 10 đang đóng băng vì hôm qua dùng Freeze
  When hôm nay người học hoàn thành 1 phiên ôn
  Then app chạy hiệu ứng phá băng và streak thành 11

Scenario: Dùng 2 Freeze cho 2 ngày liên tiếp
  Given streak là 10, có 2 Freeze, và bỏ lỡ 2 ngày liền trước hôm nay
  When hôm nay người học mở app
  Then 2 Freeze đã được dùng, streak vẫn là 10

Scenario: Bỏ lỡ nhiều ngày hơn số Freeze
  Given streak là 10, có 2 Freeze, và bỏ lỡ 3 ngày liền trước hôm nay
  When hôm nay người học mở app
  Then 2 Freeze đã bị dùng hết và streak về 0

Scenario: Mất streak
  Given streak là 10, có 0 Freeze, và hôm qua bỏ lỡ
  When hôm nay người học mở app
  Then streak về 0
```

#### US-25: Mở khóa thành tựu và huy hiệu

- **Là:** `LEARNER`
- **Tôi muốn:** nhận huy hiệu khi đạt cột mốc
- **Để:** thấy công sức của mình được ghi nhận
- **Ưu tiên:** P1
- **Quy tắc liên quan:** BR-GAME-09, BR-CHUNG-03

```gherkin
Scenario: Mở khóa thành tựu
  Given thành tựu "Lưu 50 từ" chưa mở và kho có 49 từ
  When người học lưu từ thứ 50
  Then thành tựu được mở khóa và cộng đúng số XP thưởng của thành tựu đó trong cấu hình
  And hệ thống tạo thông báo ACHIEVEMENT_UNLOCKED

Scenario: Không mở hai lần
  Given thành tựu "Lưu 50 từ" đã mở
  When người học xóa một từ rồi lưu lại
  Then thành tựu không mở lần nữa và không cộng thêm XP

Scenario: Lỗi khi xét thành tựu
  When việc xét thành tựu bị lỗi lúc lưu từ
  Then việc lưu từ vẫn thành công
```

### Thông báo, hồ sơ và cài đặt

#### US-26: Nhận thông báo đẩy nhắc ôn, challenge, streak

- **Là:** `LEARNER`
- **Tôi muốn:** được nhắc khi có thẻ tới hạn, có challenge hoặc sắp mất streak
- **Để:** không quên học
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-NOTI-01, BR-NOTI-02, BR-NOTI-03, BR-NOTI-04

```gherkin
Scenario: Nhắc ôn
  Given người học bật REVIEW_DUE và có thẻ tới hạn
  When tới giờ nhắc theo múi giờ người học
  Then app nhận một thông báo đẩy REVIEW_DUE
  And thông báo được lưu vào danh sách trong app

Scenario: Không nhắc quá 1 lần mỗi ngày
  Given hôm nay đã gửi REVIEW_DUE
  Then hôm nay không gửi REVIEW_DUE lần nữa

Scenario: Đã học thì không nhắc streak
  Given hôm nay người học đã có hoạt động hợp lệ
  Then không gửi STREAK_AT_RISK

Scenario: Đã tắt loại thông báo
  Given người học tắt DAILY_CHALLENGE
  Then không gửi thông báo đẩy DAILY_CHALLENGE

Scenario: Gửi đẩy lỗi
  When dịch vụ gửi thông báo đẩy bị lỗi
  Then thông báo vẫn có trong danh sách trong app
```

#### US-27: Xem danh sách thông báo và đánh dấu đã đọc

- **Là:** `LEARNER`
- **Tôi muốn:** xem các thông báo ở biểu tượng chuông
- **Để:** không bỏ sót tin quan trọng
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-NOTI-01, BR-NOTI-02

```gherkin
Scenario: Xem và đánh dấu đã đọc
  Given người học có 3 thông báo chưa đọc
  Then chuông trên Header hiện số 3
  When mở danh sách và chạm một thông báo
  Then thông báo đó chuyển sang đã đọc và số trên chuông còn 2

Scenario: Đánh dấu tất cả
  When người học bấm "Đánh dấu tất cả đã đọc"
  Then số trên chuông về 0

Scenario: Thành tựu khi đã tắt thông báo
  Given người học tắt ACHIEVEMENT_UNLOCKED
  When mở khóa một thành tựu
  Then không có thông báo đẩy nhưng danh sách trong app vẫn có thông báo đó
```

#### US-28: Xem hồ sơ

- **Là:** `LEARNER`
- **Tôi muốn:** xem XP, cấp, streak, lịch hoạt động và thành tựu của mình
- **Để:** theo dõi hành trình học
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-GAME-02, BR-GAME-04

```gherkin
Scenario: Xem hồ sơ
  When người học mở Profile
  Then thấy tên, ảnh đại diện, cấp và thanh tiến độ tới cấp sau, tổng XP, streak hiện tại, số Freeze
  And thấy lịch streak và danh sách thành tựu đã mở, chưa mở

Scenario: Sửa tên hiển thị
  When người học đổi tên hiển thị thành chuỗi rỗng
  Then hệ thống trả 400
```

#### US-29: Đổi cài đặt

- **Là:** `LEARNER`
- **Tôi muốn:** đổi trình độ, mục tiêu, ngôn ngữ giao diện, âm thanh, haptic và loại thông báo
- **Để:** app hợp với thói quen của tôi
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-ONB-03, BR-GOAL-02, BR-NOTI-02, BR-UI-02, BR-UI-03

```gherkin
Scenario: Đổi ngôn ngữ giao diện
  When người học chọn ngôn ngữ giao diện EN
  Then toàn bộ chữ trên app chuyển sang tiếng Anh ngay, không cần khởi động lại

Scenario: Tắt âm thanh và haptic
  When người học tắt âm thanh và haptic
  Then các hiệu ứng sau đó không phát tiếng và không rung

Scenario: Đổi trình độ
  When người học đổi trình độ từ A2 sang B1
  Then nội dung AI sinh sau đó theo mức B1

Scenario: Giá trị không hợp lệ
  When app gửi trình độ "Z9"
  Then hệ thống trả 400
```

### Quản trị

#### US-30: Đăng nhập web quản trị

- **Là:** `ADMIN`
- **Tôi muốn:** đăng nhập vào web quản trị
- **Để:** vận hành hệ thống
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AUTH-08

```gherkin
Scenario: Đăng nhập thành công
  Given tài khoản ADMIN tạo bằng seed
  When đăng nhập trên web quản trị đúng email và mật khẩu
  Then vào trang Dashboard

Scenario: LEARNER đăng nhập web quản trị
  Given tài khoản LEARNER
  When đăng nhập trên web quản trị
  Then hệ thống trả 403

Scenario: Chưa đăng nhập
  When gọi API quản trị không có token
  Then hệ thống trả 401
```

#### US-31: Xem Dashboard tổng quan

- **Là:** `ADMIN`
- **Tôi muốn:** xem số liệu tổng của hệ thống
- **Để:** nắm tình hình sử dụng
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-ADMIN-02

```gherkin
Scenario: Xem Dashboard
  When ADMIN mở Dashboard
  Then thấy tổng số người dùng, số người hoạt động hôm nay, số lượt chụp, số từ đã lưu và số challenge hoàn thành

Scenario: LEARNER gọi API Dashboard
  When token LEARNER gọi API Dashboard
  Then hệ thống trả 403
```

#### US-32: Tìm người dùng, khóa và mở khóa tài khoản

- **Là:** `ADMIN`
- **Tôi muốn:** tìm người dùng và khóa hoặc mở khóa tài khoản
- **Để:** xử lý tài khoản vi phạm
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-ADMIN-01, BR-AUTH-07

```gherkin
Scenario: Tìm người dùng
  When ADMIN tìm theo email "an@"
  Then danh sách hiện người dùng khớp kèm trạng thái, ngày tạo và số liệu tổng

Scenario: Khóa tài khoản
  Given LEARNER "an@example.com" đang ACTIVE
  When ADMIN khóa tài khoản này
  Then tài khoản chuyển sang LOCKED
  And phiên đang mở của người học bị từ chối ở lần gọi API kế tiếp

Scenario: Mở khóa
  Given tài khoản đang LOCKED
  When ADMIN mở khóa
  Then tài khoản về ACTIVE và dữ liệu học còn nguyên

Scenario: Tự khóa chính mình
  When ADMIN khóa tài khoản của chính mình
  Then hệ thống trả 409
```

#### US-33: Chọn model AI cho từng tác vụ

- **Là:** `ADMIN`
- **Tôi muốn:** chọn model AI cho từng tác vụ
- **Để:** cân bằng chất lượng và chi phí
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AI-03

```gherkin
Scenario: Đổi model
  Given tác vụ WORD_CONTENT đang dùng model A
  When ADMIN đổi sang model B
  Then các lượt gọi WORD_CONTENT sau đó dùng model B
  And các lượt đang chạy không bị ảnh hưởng

Scenario: Model không hợp lệ
  When ADMIN chọn một model không có trong danh sách hỗ trợ
  Then hệ thống trả 400
```

#### US-34: Xem thống kê dùng AI

- **Là:** `ADMIN`
- **Tôi muốn:** xem số lượt gọi, tỷ lệ lỗi, thời gian phản hồi và số lượt báo sai
- **Để:** theo dõi chất lượng và chi phí AI
- **Ưu tiên:** P0
- **Quy tắc liên quan:** BR-AI-04, BR-AI-05, BR-ADMIN-03

```gherkin
Scenario: Xem thống kê theo tác vụ
  When ADMIN mở thống kê AI và lọc theo tác vụ OBJECT_DETECTION
  Then thấy số lượt gọi, tỷ lệ lỗi, thời gian phản hồi trung bình và số lượt báo sai của tác vụ đó
  And xem được theo từng model

Scenario: LEARNER gọi API thống kê
  When token LEARNER gọi API thống kê AI
  Then hệ thống trả 403
```
