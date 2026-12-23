---
status: draft
updated: 2026-12-23
---

# Quy tắc nghiệp vụ

Nguồn chuẩn cho mọi quy tắc nghiệp vụ. Giá trị trạng thái và loại thông báo nằm ở [enum.md](enum.md). Vai trò và quyền nằm ở [rbac-matrix.md](../architecture/rbac-matrix.md). Bối cảnh sản phẩm nằm ở [PRODUCT.md](../../PRODUCT.md).

Nguồn gốc: tài liệu đặc tả 20/12 và BR01 đến BR12 của tài liệu 10/12, cộng với các quyết định ở buổi kickoff ngày 23/12/2026. Mã cũ của tài liệu 10/12 ghi trong ngoặc, ví dụ `(BR01)`.

## Quy tắc chung

- **BR-CHUNG-01:** Thời gian lưu trong CSDL theo UTC. Mỗi người học có trường múi giờ (IANA, ví dụ `Asia/Ho_Chi_Minh`) lấy từ máy khi đăng nhập. "Một ngày" của người học là từ 00:00 tới 23:59:59 theo múi giờ đó. Quy tắc này dùng cho streak, Daily Goals, Daily Challenge và đồng hồ đếm ngược tới nửa đêm.
- **BR-CHUNG-02:** Các giá trị số của trò chơi hóa và hệ thống lưu trong bảng cấu hình, seed sẵn: điểm XP, ngưỡng cấp độ, điều kiện thành tựu, mốc Streak Freeze, ngưỡng giây của Image Quiz, số thẻ tối đa mỗi phiên ôn, số từ mới và số thẻ ôn của từng mức mục tiêu. Muốn đổi thì sửa seed, không viết cứng trong code. MVP không có trang Admin để đổi các giá trị này.
- **BR-CHUNG-03:** Lỗi khi gửi thông báo hoặc cộng thành tựu không được làm hỏng hành động chính. Ví dụ: lưu từ thành công thì vẫn trả thành công, kể cả khi gửi thông báo đẩy bị lỗi.
- **BR-CHUNG-04:** Mỗi lần cộng XP, cũng như mỗi lần cấp hoặc dùng Streak Freeze, đều ghi một bản ghi giao dịch kèm nguồn. Không sửa thẳng con số tổng.
- **BR-CHUNG-05:** Không lưu API key của AI trong app mobile. Mọi lượt gọi AI đi qua Backend. `(BR10)`

## Tài khoản

```mermaid
stateDiagram-v2
  [*] --> PENDING_VERIFICATION: Đăng ký bằng email
  [*] --> ACTIVE: Đăng nhập Google lần đầu
  PENDING_VERIFICATION --> ACTIVE: Nhập đúng OTP
  ACTIVE --> LOCKED: ADMIN khóa
  LOCKED --> ACTIVE: ADMIN mở khóa
```

- **BR-AUTH-01:** Email là duy nhất trên toàn hệ thống, không phân biệt hoa thường, bất kể đăng ký bằng cách nào. Đăng ký bằng email đã có tài khoản `ACTIVE` hoặc `LOCKED` thì trả `409`.
- **BR-AUTH-02:** Đăng ký bằng email tạo tài khoản ở `PENDING_VERIFICATION` và gửi OTP 6 chữ số với mục đích `VERIFY_EMAIL`. Nhập đúng thì chuyển sang `ACTIVE`. Đăng ký lại bằng email đang `PENDING_VERIFICATION` thì cập nhật mật khẩu mới và gửi OTP mới, không trả `409`.
- **BR-AUTH-03:** OTP chỉ dùng được một lần, có hạn dùng, giới hạn số lần nhập sai và có thời gian chờ trước khi gửi lại. OTP mới làm OTP cũ cùng mục đích hết hiệu lực.
- **BR-AUTH-04:** Tài khoản `PENDING_VERIFICATION` đăng nhập thì được chuyển tới màn nhập OTP, chưa vào được tính năng học.
- **BR-AUTH-05:** Mỗi tài khoản chỉ có một cách đăng nhập (`AuthProvider`), không liên kết. Đăng nhập Google lần đầu tạo tài khoản `LEARNER` ở `ACTIVE`, bỏ qua OTP. Email Google đã thuộc một tài khoản `EMAIL` thì trả `409` "Email đã được sử dụng", không tự gộp tài khoản.
- **BR-AUTH-06:** Quên mật khẩu gửi OTP với mục đích `RESET_PASSWORD`. Đặt lại mật khẩu thành công thì đăng xuất mọi phiên đang mở. Khi email không tồn tại hoặc thuộc tài khoản `GOOGLE`, hệ thống không gửi OTP nhưng vẫn trả cùng một thông báo để không lộ email nào đã đăng ký.
- **BR-AUTH-07:** Tài khoản `LOCKED` không đăng nhập được. Phiên đang mở bị từ chối ở lần gọi API kế tiếp, trả `401`. Dữ liệu được giữ nguyên.
- **BR-AUTH-08:** Tài khoản `ADMIN` chỉ tạo bằng seed và chỉ đăng nhập vào web quản trị. Token ADMIN gọi API của app học thì trả `403`, và ngược lại.

## Onboarding

- **BR-ONB-01:** Onboarding hỏi trình độ (`ProficiencyLevel`), mục đích học và mục tiêu hằng ngày. Bước chọn ngôn ngữ học tự ẩn vì MVP chỉ có `EN`.
- **BR-ONB-02:** Người học bỏ qua được bước thử camera nếu chưa muốn cấp quyền camera.
- **BR-ONB-03:** Người học chưa xong onboarding thì mỗi lần mở app được đưa về bước còn dở. Trình độ, mục đích và mục tiêu đổi được sau đó trong Settings.

## Khám phá bằng camera

- **BR-SCAN-01:** Chụp trước rồi mới phân tích (capture-then-analyze). App nén ảnh trước khi gửi lên, không nhận diện liên tục theo thời gian thực.
- **BR-SCAN-02:** Chế độ `EXPLORE` cho chụp trực tiếp hoặc chọn ảnh từ thư viện. Chế độ `CHALLENGE` chỉ cho chụp trực tiếp.
- **BR-SCAN-03:** Mỗi lượt chụp có một `ScanStatus`. Nếu `FAILED` hoặc `NO_OBJECT`, app báo rõ lý do và cho thử lại. Mỗi lần thử lại là một lượt mới.
- **BR-SCAN-04:** MVP không giới hạn số lượt gọi AI mỗi ngày. Backend chỉ chặn spam bằng giới hạn số request trong mỗi phút cho mỗi người. Vượt giới hạn thì trả `429`.
- **BR-SCAN-05:** Mọi ảnh gửi lên đều được lưu lâu dài ở bản đã nén: ảnh khám phá, kể cả lượt không lưu từ nào, và ảnh nộp challenge. Ảnh dùng cho Image Quiz, lịch sử khám phá và đối chiếu khi có báo sai. Điều khoản sử dụng ghi rõ việc lưu ảnh. Quyết định này thay BR12 của tài liệu 10/12.

- **BR-SCAN-06:** Lượt chụp ở `PROCESSING` quá thời gian chờ trong cấu hình thì chuyển sang `FAILED`, kể cả khi server khởi động lại giữa chừng.
- **BR-SCAN-07:** AI không trả tọa độ đủ tin cậy thì app chỉ hiện danh sách từ nhận ra, không vẽ khung, và không coi đó là lỗi.

## AI

- **BR-AI-01:** Nội dung AI sinh ra (ví dụ, hội thoại, giải thích) theo trình độ hiện tại của người học và ngữ cảnh của từ trong ảnh. `(BR03)`
- **BR-AI-02:** Backend kiểm tra cấu trúc đầu ra của AI theo schema trước khi dùng hoặc lưu. Sai cấu trúc thì coi là lỗi, thử lại có giới hạn, rồi trả lỗi cho người dùng. Không trả nội dung lỗi cấu trúc ra app. `(BR04)`
- **BR-AI-03:** Mỗi `AiTask` dùng model do ADMIN chọn trong cấu hình AI. Đổi model chỉ ảnh hưởng các lượt gọi sau đó.
- **BR-AI-04:** Mỗi lượt gọi AI ghi lại tác vụ, model, người gọi, thời gian phản hồi, thành công hay lỗi, và số token nếu có. Thống kê AI của Admin lấy từ dữ liệu này.
- **BR-AI-05:** Người học bấm "Báo sai" được trên kết quả nhận diện hoặc nội dung một từ. Hệ thống ghi lại báo cáo kèm lượt gọi AI liên quan, và hiện số lượt báo sai trong thống kê AI. MVP chưa có màn xử lý từng báo cáo. `(BR11)`
- **BR-AI-06:** Câu hỏi tự do khi học thêm với AI phải xoay quanh việc học tiếng Anh. Yêu cầu ngoài phạm vi thì AI từ chối nhẹ nhàng.

## Kho từ vựng

- **BR-VOCAB-01:** Người học chỉ xem và quản lý kho từ của chính mình. `(BR01)`
- **BR-VOCAB-02:** Không lưu trùng trong kho cá nhân. Trùng là cùng từ, cùng loại từ và cùng nghĩa tiếng Việt. Từ và nghĩa được so sau khi chuẩn hóa: viết thường, bỏ khoảng trắng thừa. `(BR02)`
  - Trùng thì trả `409` và app mở từ đã có.
  - Cùng từ và loại từ nhưng khác nghĩa thì lưu thành mục riêng.
  - Kho đã có cùng từ và loại từ thì trước khi lưu, app hiện các nghĩa đã lưu. Người học chọn "Mở từ đã có" hoặc "Lưu nghĩa mới". Cách này xử lý trường hợp AI diễn đạt cùng một nghĩa bằng câu chữ khác.
- **BR-VOCAB-03:** Lưu một từ thì tạo ngay một thẻ ôn ở `CardState` `NEW`.
- **BR-VOCAB-04:** Xóa từ khỏi kho thì xóa luôn thẻ ôn, lịch sử ôn, và gỡ từ khỏi yêu thích cùng các bộ sưu tập. XP đã nhận không bị trừ. Đồ vật trong challenge lưu bản sao của từ lúc tạo challenge, nên xóa từ không ảnh hưởng challenge đang chạy.
- **BR-VOCAB-05:** Tên bộ sưu tập không được trùng trong cùng một người học. Một từ thuộc được nhiều bộ sưu tập. Xóa bộ sưu tập không xóa các từ trong đó.

## Ôn tập FSRS

- **BR-REVIEW-01:** Lịch ôn tính bằng `ts-fsrs`, tính lại sau mỗi lần đánh giá. Không ai sửa tay `CardState` hay hạn ôn. `(BR05)`
- **BR-REVIEW-02:** Với Flashcard, người học tự chọn một trong bốn mức `AGAIN`, `HARD`, `GOOD`, `EASY`.
- **BR-REVIEW-03:** Với Image Quiz, hệ thống tự quy ra mức đánh giá:

  | Kết quả | Mức đánh giá |
  | --- | --- |
  | Trả lời sai | `AGAIN` |
  | Đúng nhưng chậm hơn ngưỡng giây trong cấu hình | `HARD` |
  | Đúng trong ngưỡng | `GOOD` |

  Image Quiz không bao giờ tự cho `EASY`.
- **BR-REVIEW-04:** Image Quiz chỉ dùng cho từ có ảnh đã lưu. Từ không có ảnh thì ôn bằng Flashcard. Mỗi câu Image Quiz có 4 lựa chọn: 1 đáp án đúng và 3 đáp án nhiễu lấy ngẫu nhiên từ kho của người học, khác đáp án đúng. Kho không đủ thì bù từ danh sách đồ vật phổ biến đã seed sẵn. Không gọi AI để tạo đáp án.
- **BR-REVIEW-05:** Server tính lịch ôn. App gửi kết quả từng câu, không gửi lịch đã tính sẵn. Một câu chỉ được chấm một lần: gửi lại cùng câu thì không tính thêm.
- **BR-REVIEW-06:** Hết phiên ôn, app hiện số câu đúng, số câu sai, XP nhận được và tiến độ.
- **BR-REVIEW-07:** Bấm "Ôn ngay" mở một phiên gồm tối đa N thẻ tới hạn, hạn sớm nhất trước. N lấy từ cấu hình (BR-CHUNG-02). Chấm hết các thẻ trong phiên là hoàn thành phiên. Còn thẻ tới hạn thì người học mở phiên mới. Thoát giữa phiên thì các thẻ đã chấm vẫn giữ lịch mới, nhưng phiên chưa tính là hoàn thành.

## Daily Goals

- **BR-GOAL-01:** Daily Goals gồm 2 mục `DISCOVER_WORDS` và `REVIEW_WORDS`. Người học chọn một mức `DailyGoalLevel` ở onboarding hoặc Settings. Mỗi mức quy ra số từ mới và số thẻ ôn theo cấu hình (BR-CHUNG-02). Tiến độ cập nhật theo hoạt động thật, và về 0 khi sang ngày mới (BR-CHUNG-01).
- **BR-GOAL-03:** Xong cả 2 mục trong ngày thì được thưởng XP hoàn thành Daily Goals đúng một lần trong ngày đó. Daily Challenge tách riêng, không phải một mục của Daily Goals.
- **BR-GOAL-02:** Đổi mức mục tiêu trong ngày chỉ có hiệu lực từ ngày kế tiếp.

## Daily Challenge

```mermaid
stateDiagram-v2
  [*] --> IN_PROGRESS: Hệ thống tạo challenge của ngày
  IN_PROGRESS --> COMPLETED: Tìm đủ 3 đồ vật
  IN_PROGRESS --> EXPIRED: Qua nửa đêm theo múi giờ người học
```

- **BR-CHAL-01:** Mỗi người học có tối đa 1 challenge mỗi ngày, gồm 3 đồ vật. Challenge được tạo khi người học mở challenge lần đầu trong ngày.
- **BR-CHAL-02:** Cách chọn đồ vật: `(BR06)`
  - chỉ chọn từ chỉ đồ vật cụ thể, chụp ảnh được;
  - ưu tiên từ trong kho cá nhân, trước hết là thẻ sắp tới hạn ôn;
  - kho không đủ 3 từ phù hợp thì bù bằng danh sách đồ vật phổ biến đã seed sẵn;
- **BR-CHAL-03:** Mỗi lần nộp ảnh cho một đồ vật được AI xác minh và trả `SubmissionResult`.
  - `MATCHED` thì đồ vật chuyển sang `FOUND`.
  - `NOT_MATCHED` hoặc `ERROR` thì người học thử lại được, không giới hạn số lần.
- **BR-CHAL-04:** Cả 3 đồ vật `FOUND` thì challenge chuyển sang `COMPLETED`. Qua nửa đêm mà chưa xong thì chuyển sang `EXPIRED`. Đồ vật đã tìm được vẫn giữ kết quả.
- **BR-CHAL-05:** XP của challenge chỉ cộng khi xác minh thành công `(BR07)`, và mỗi challenge chỉ nhận thưởng hoàn thành một lần `(BR08)`. Nộp lại sau khi `COMPLETED` thì không cộng thêm.

## Trò chơi hóa

### XP và cấp độ

- **BR-GAME-01:** XP được cộng khi:
  - lưu từ mới;
  - hoàn thành phiên ôn;
  - hoàn thành Daily Goals;
  - tìm được đồ vật trong challenge, và hoàn thành challenge;
  - đạt cột mốc hoặc thành tựu.

  Số điểm của từng hoạt động lấy từ bảng cấu hình (BR-CHUNG-02).
- **BR-GAME-02:** XP không bị trừ. Cấp độ tính từ tổng XP đã kiếm theo bảng ngưỡng cấp trong cấu hình. Mỗi cấp có một danh hiệu.
- **BR-GAME-03:** Lên cấp thì tạo thông báo `LEVEL_UP`, app chạy hiệu ứng chúc mừng.

### Streak và Streak Freeze

- **BR-GAME-04:** Ngày hợp lệ là ngày có ít nhất một trong ba hoạt động:
  - lưu ít nhất 1 từ mới;
  - hoàn thành 1 phiên ôn;
  - tìm được 1 đồ vật trong challenge.

  Chỉ mở app thì không tính. `(BR09)`
- **BR-GAME-05:** Ngày hợp lệ đầu tiên sau một ngày hợp lệ thì streak tăng 1. Nhiều hoạt động trong cùng một ngày chỉ tính 1.
- **BR-GAME-06:** Cứ đủ mỗi 7 ngày streak liên tiếp thì người học được cộng 1 Streak Freeze, giữ tối đa 2.
- **BR-GAME-07:** Hết một ngày không có hoạt động hợp lệ mà còn Freeze thì Freeze tự kích hoạt: trừ 1 Freeze, streak bị đóng băng (giữ nguyên số, không tăng) và tạo thông báo `STREAK_FREEZE_USED`. Người học không cần bấm gì.
  - Mỗi ngày bỏ lỡ tốn 1 Freeze. Freeze dùng được cho nhiều ngày liên tiếp, tối đa bằng số Freeze đang giữ (tối đa 2).
  - Freeze đã tự dùng cho các ngày trước đó thì không hoàn lại. Ví dụ bỏ lỡ 3 ngày với 2 Freeze: 2 ngày đầu dùng hết 2 Freeze, ngày thứ 3 không còn Freeze nên streak về 0.
  - Ngày hợp lệ kế tiếp sau thời gian đóng băng: app chạy hiệu ứng phá băng, streak tăng tiếp từ số đang giữ.
- **BR-GAME-08:** Streak và việc dùng Freeze được tính lại khi người học có hoạt động hoặc mở app ở ngày mới, dựa vào ngày hợp lệ gần nhất. Không cần một tác vụ chạy lúc nửa đêm để làm việc này.

### Thành tựu

- **BR-GAME-09:** Thành tựu được định nghĩa trong bảng cấu hình, gồm loại điều kiện và ngưỡng. Ví dụ: lưu 50 từ, streak 30 ngày, hoàn thành 10 challenge.
  - Mỗi thành tựu chỉ mở khóa một lần.
  - Mở khóa thì cộng XP thưởng nếu có, và tạo thông báo `ACHIEVEMENT_UNLOCKED`.

## Giao diện chung

- **BR-UI-01:** Home là Daily Dashboard, gồm:
  - streak hiện tại và trạng thái đóng băng;
  - tiến độ Daily Goals;
  - số thẻ tới hạn và nút "Ôn ngay";
  - lối vào Daily Challenge kèm số đồ vật đã tìm;
  - chuông thông báo trên Header.
- **BR-UI-02:** Âm thanh và haptic phát cho các sự kiện chính: lưu từ, trả lời đúng, trả lời sai, lên cấp, mở khóa thành tựu, hoàn thành challenge. Mặc định bật. Tắt trong Settings thì không phát. Âm thanh và haptic bật tắt riêng.
- **BR-UI-03:** Ngôn ngữ giao diện là `VI` hoặc `EN`, đổi trong Settings và có hiệu lực ngay. Lần đầu mở app thì theo ngôn ngữ của máy; máy không dùng tiếng Việt thì chọn `EN`.

## Thông báo

- **BR-NOTI-01:** Mỗi thông báo được gửi đẩy qua Expo Notifications, và lưu vào danh sách trong app. Người học xem danh sách, đánh dấu đã đọc từng cái hoặc tất cả.
- **BR-NOTI-02:** Người học bật hoặc tắt được từng loại thông báo trong Settings. Loại đã tắt thì không gửi đẩy. Thông báo về thành tựu và lên cấp vẫn lưu vào danh sách trong app.
- **BR-NOTI-03:** Mỗi loại nhắc nhở gửi tối đa 1 lần mỗi ngày cho mỗi người học: `REVIEW_DUE`, `DAILY_CHALLENGE` và `STREAK_AT_RISK`. Giờ gửi tính theo múi giờ của người học.
- **BR-NOTI-04:** Không gửi `STREAK_AT_RISK` khi trong ngày đã có hoạt động hợp lệ, hoặc khi streak đang là 0.

## Quản trị

- **BR-ADMIN-01:** ADMIN khóa hoặc mở khóa được tài khoản `LEARNER`. Không khóa được chính mình, thử thì trả `409`.
- **BR-ADMIN-02:** Dashboard chỉ hiện số liệu tổng hợp, ví dụ số người dùng, số người hoạt động trong ngày, số lượt chụp, số từ đã lưu và số challenge hoàn thành.
- **BR-ADMIN-03:** Thống kê AI hiện số lượt gọi, tỷ lệ lỗi, thời gian phản hồi trung bình và số lượt báo sai. Mỗi chỉ số xem được theo tác vụ và theo model.

## Chưa chốt

| Câu hỏi | Ai quyết |
| --- | --- |
| Điểm XP của từng hoạt động, bảng ngưỡng cấp độ và danh hiệu, danh sách thành tựu ban đầu | Người dùng |
| Ngưỡng giây của Image Quiz. Bản nháp đề xuất 8 giây | Người dùng |
| Thời hạn OTP, số lần nhập sai tối đa, thời gian chờ gửi lại | Người dùng |
| Giới hạn số request mỗi phút chống spam AI | Giai đoạn 3, kiến trúc |
| Giờ gửi các loại nhắc nhở, và người học có tự chọn giờ nhắc không | Người dùng |
| Danh sách đồ vật phổ biến seed sẵn cho challenge: nguồn và số lượng | Người dùng |
| Cách xác định một từ là "đồ vật chụp được" khi chọn cho challenge, ví dụ AI gắn cờ lúc lưu từ | Giai đoạn 3, kiến trúc |
| Người học tự xóa tài khoản: có làm trong MVP không, và xóa những dữ liệu nào | Người dùng |
| Đổi múi giờ: có chặn không, ví dụ chỉ có hiệu lực từ ngày sau và tối đa 1 lần trong 24 giờ, để không gian lận streak hay challenge | Người dùng |
| Challenge có được chọn lại đồ vật đã có trong challenge của ngày hôm trước không | Người dùng |
| Báo sai trùng: US-12 đang giả định mỗi kết quả AI chỉ được một người báo sai một lần | Người dùng |
| Nghĩa của từ luôn bằng tiếng Việt, hay đổi theo ngôn ngữ giao diện khi chọn `EN` | Người dùng |
