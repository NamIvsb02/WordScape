---
status: draft
updated: 2026-12-23
---

# Product

<!-- impeccable:product-schema 1 -->

Nguồn: `WordScape_Spec_va_Design_Decisions.docx` (bản 20/12/2026, gồm Phần III "Tổng kết quyết định thiết kế"). Phần III thay thế Phần I và II khi khác nhau. Bản `WordScape_Yeu_cau_va_Tech_Stack.docx` (10/12/2026) chỉ dùng để tham khảo.

## Platform

mobile (Android, iOS) và web (Admin Website)

## Users

- **GUEST**: người chưa đăng nhập. Xem màn giới thiệu, đăng ký, đăng nhập, khôi phục mật khẩu. Không gọi được AI.
- **LEARNER**: người học tiếng Anh, dùng app di động. Khám phá từ vựng bằng camera, học với AI, quản lý kho từ, ôn tập, làm Daily Challenge, theo dõi tiến độ, quản lý hồ sơ.
- **ADMIN**: quản trị viên, dùng Admin Website. Trong MVP: xem Dashboard, quản lý người dùng, quản lý AI.
- Ngoài MVP: **MODERATOR** (kiểm duyệt Community) làm cùng Community.

## Product Purpose

Người học thường thuộc nghĩa của từ trong sách hoặc danh sách soạn sẵn, nhưng khó liên hệ với đồ vật và tình huống thật, thiếu cách ôn phù hợp và dễ bỏ cuộc vì thiếu động lực.

WordScape biến môi trường xung quanh thành tài liệu học: người học chụp ảnh đồ vật, AI nhận diện và tạo từ vựng theo ngữ cảnh, người học lưu từ, ôn bằng lịch ôn cá nhân hóa (FSRS), rồi vận dụng bằng thử thách tìm và chụp đồ vật ngoài đời.

Vòng học: Khám phá → Học theo ngữ cảnh → Ghi nhớ → Thử thách. Bước "Chia sẻ" thuộc Community, làm sau MVP.

Thành công là khi người học tự đi hết vòng học: chụp ảnh, lưu từ, quay lại ôn đúng lúc được nhắc, và hoàn thành thử thách bằng đồ vật thật.

## Positioning

| Cách học thông thường | WordScape |
| --- | --- |
| Từ soạn sẵn | Khám phá từ môi trường thực tế qua camera |
| Ví dụ cố định | AI tạo câu, cụm từ, hội thoại theo ảnh và trình độ |
| Lịch ôn cố định | Lịch ôn thích ứng theo từng người (FSRS) |
| Bài tập trong app | Thử thách tìm và chụp đồ vật ngoài đời |

Lấy cảm hứng từ các app học có trò chơi hóa, nhưng không sao chép: có nhận diện riêng (linh vật mèo tam thể, bảng màu Calico Orange) và trọng tâm là khám phá thế giới thật, không phải lộ trình bài học cố định.

**AI được làm:** nhận diện đồ vật trong ảnh, trích xuất từ vựng, tạo câu ví dụ, cụm từ, hội thoại và giải thích theo trình độ, xác minh ảnh trong Daily Challenge, hỗ trợ tạo bài tập.

**AI không được làm:** tính lịch ôn (do FSRS ở backend); tự cộng XP khi chưa xác minh thành công. Kết quả AI không được coi là luôn đúng: nghĩa, phiên âm và kết quả nhận diện phải được kiểm tra cấu trúc, và người học có thể báo cáo kết quả sai.

## Scope

### MVP phải có

Vòng học cốt lõi:

1. Tài khoản: đăng ký bằng email, xác minh email bằng OTP, đăng nhập bằng email hoặc Google (dùng Google thì bỏ qua OTP), đăng xuất, quên và đặt lại mật khẩu, duy trì phiên.
2. Onboarding: giới thiệu linh vật, chọn trình độ, mục đích học, mục tiêu ngày, xin quyền theo kiểu giải thích trước, khám phá đầu tiên (có thể để sau).
3. Khám phá bằng camera: chụp ảnh hoặc chọn từ thư viện, xem trước, cắt, AI phân tích, hiển thị kết quả có khung đối tượng khi có tọa độ, lịch sử khám phá.
4. Học theo ngữ cảnh với AI: trang chi tiết từ và hội thoại với AI theo từ đang học, có câu hỏi gợi ý và yêu cầu tùy chỉnh.
5. Kho từ vựng cá nhân: lưu, xóa, tìm kiếm, lọc theo trạng thái ghi nhớ, yêu thích, bộ sưu tập theo chủ đề.
6. Ôn tập ngắt quãng bằng FSRS với bốn mức Quên, Khó, Nhớ, Dễ; nhắc khi có từ đến hạn. Dạng bài trong MVP: Flashcard và Image Quiz (nhìn ảnh chọn từ). Các dạng khác làm sau, người dùng sẽ báo khi tới lúc.
7. Daily Challenge: 3 món mỗi ngày, chỉ chụp trực tiếp, AI xác minh, cộng XP khi đúng.
8. Trò chơi hóa: XP, streak, Streak Freeze, Daily Goals, Level và danh hiệu, thành tựu và huy hiệu.
9. Home dạng Daily Dashboard, Profile, Settings.
10. Âm thanh và haptic cho các sự kiện chính, có công tắc bật tắt trong Settings.
11. Giao diện song ngữ tiếng Việt và tiếng Anh.
12. Admin Website tối thiểu: đăng nhập, Dashboard tổng quan, quản lý người dùng (danh sách, chi tiết, khóa và mở khóa), quản lý AI (xem model theo nghiệp vụ, đổi model, thống kê lượt gọi, tỷ lệ thành công, thời gian phản hồi).

### Không làm trong MVP

- Community: bài đăng, bình luận, thả tim, gắn thẻ, lưu bài, tìm kiếm người dùng, chặn người dùng, báo cáo nội dung và hồ sơ, Follow. Làm sau khi vòng học chạy ổn.
- Vai trò MODERATOR và mọi chức năng kiểm duyệt.
- Leaderboard: bỏ, chuyển sang Future Development.
- Màn Review Setup: bấm "Ôn ngay" là vào bài luôn.
- Dạng bài ôn Listening Quiz, Fill in the Blank, Word Matching, Sentence Building: làm sau MVP.
- Admin: quản lý nội dung học tập, cấu hình trò chơi hóa (XP, thử thách, cấp độ, thành tựu), quản lý thông báo và phản hồi, Audit Logs, System Health, quản lý vai trò và quyền chi tiết.
- Dark Mode và System Theme: chỉ Light Mode.
- Tiền ảo, cửa hàng vật phẩm, trang phục linh vật, nuôi thú cưng.
- AI Playground, Prompt Editor, Prompt Versioning, Model Comparison, AI Evaluation Studio. Prompt do developer quản lý trong mã nguồn.
- Nhận diện thời gian thực, AI chạy trên máy, học offline, tự huấn luyện mô hình.
- Kết bạn, nhắn tin, học nhóm, thử thách giữa bạn bè, đa ngôn ngữ học.
- Sign in with Apple: chỉ cần khi phát hành App Store.
- Microservices, CQRS, Event Sourcing, Outbox, vector database, RAG.

### Mốc thời gian

Luận văn. Thời gian còn lại 3 đến 5 tháng tính từ 23/12/2026, tức khoảng cuối tháng 3 đến cuối tháng 5/2027. Ngày nộp và ngày bảo vệ cụ thể: xem "Chưa chốt".

## Operating Context

- Thiết bị: điện thoại Android và iOS, ưu tiên chiều dọc, hỗ trợ tai thỏ, Dynamic Island và Home Indicator. Admin Website ưu tiên desktop, hỗ trợ laptop và tablet, không tối ưu cho điện thoại.
- Ngôn ngữ học: tiếng Anh. Ngôn ngữ giao diện: tiếng Việt và tiếng Anh, độc lập với ngôn ngữ học.
- Bước chọn ngôn ngữ học tự ẩn khi chỉ có một ngôn ngữ đang bật.
- Phải có tài khoản trước khi gọi AI, để kiểm soát chi phí.
- Dịch vụ ngoài: nhà cung cấp AI đa phương thức (dự kiến Gemini), email gửi OTP, đăng nhập Google, nơi lưu ảnh. Công nghệ cụ thể chốt ở giai đoạn 2 trong `STACK.md`.
- Không có thanh toán.

## Capabilities and Constraints

### Năng lực cốt lõi

- Chụp trước rồi mới phân tích (capture-then-analyze), không nhận diện liên tục.
- AI không trả được tọa độ đủ tin cậy thì vẫn hiển thị danh sách từ, không làm gián đoạn.
- Lịch ôn tính bằng FSRS ở backend, không cần gọi AI.
- Kết quả các dạng quiz tự quy đổi sang mức đánh giá FSRS.
- Linh vật phản hồi theo trạng thái người học: chào, suy nghĩ khi AI phân tích, vui, động viên, ăn mừng.

### Ràng buộc sản phẩm

- Người học chỉ xem và sửa kho từ, lịch sử, tiến độ của chính mình.
- Không lưu trùng một từ cùng nghĩa trong kho cá nhân.
- XP của Daily Challenge chỉ cộng khi AI xác minh ảnh thành công. Mỗi thử thách chỉ nhận thưởng hoàn thành một lần.
- Chế độ Thử thách chỉ cho chụp trực tiếp, ẩn chọn ảnh từ thư viện, để hạn chế gian lận.
- Ảnh người học gửi lên được lưu lâu dài ở bản đã nén, ghi rõ trong điều khoản sử dụng. Quyết định này thay BR12 của tài liệu 10/12.
- Không để AI API key trong ứng dụng di động.
- Kiểm tra cấu trúc đầu ra của AI trước khi dùng.

### Ràng buộc quy trình nhóm

- Dự án cá nhân: một người vừa thiết kế vừa lập trình, tự duyệt PR.
- Git Flow: mọi thay đổi vào `main` và `develop` đi qua Pull Request. Chi tiết ở `.agents/rules/workflow.md`.
- Agent không tự commit, push, đổi schema hay chạy migration khi chưa được đồng ý.

## Success Metrics

Tiêu chí nghiệm thu cho luận văn:

- Demo được trọn vòng học trên điện thoại thật: đăng ký, onboarding, chụp ảnh, nhận từ, lưu từ, học với AI, ôn tập FSRS, hoàn thành Daily Challenge và nhận XP, streak tăng.
- Có bộ ảnh kiểm thử để đánh giá AI theo các tiêu chí: độ chính xác nhận diện, độ chính xác từ vựng, chất lượng câu ví dụ, độ chính xác xác minh thử thách, thời gian phản hồi, chi phí, tỷ lệ thành công.
- Mỗi màn hình chủ lực có đủ trạng thái đang tải, rỗng, lỗi, và dùng được ở cỡ chữ 100%, 130%, 200%.

Ngưỡng số cụ thể: xem "Chưa chốt".

## Brand Commitments

- Tên: WordScape.
- Linh vật: mèo tam thể của chủ dự án, vẽ theo phong cách geometric flat vector, bo tròn, đóng vai bạn đồng hành và vai AI trong hội thoại. Đây là câu chuyện thương hiệu có thật.
- Màu: hệ Calico Orange lấy từ mèo tam thể, cam ấm, trắng kem, đen than. Primary `#F28C38`, nền `#FFF8EF`. Token đầy đủ chốt ở giai đoạn 5 trong `DESIGN_SYSTEM.md`.
- Font: Nunito cho app, Inter (dự kiến) cho Admin.
- Phong cách: app vui nhộn, có trò chơi hóa, chuyển động "juicy"; Admin tối giản, chuyên nghiệp, ưu tiên dữ liệu.

## Product Principles

1. Thế giới thật là tài liệu học: ưu tiên khám phá và thử thách ngoài đời hơn bài tập soạn sẵn.
2. AI hỗ trợ, không phải nguồn sự thật: mọi đầu ra AI được kiểm tra, có phương án dự phòng và người học được báo sai.
3. Một hành động chính trên mỗi màn hình.
4. Chờ AI phải vui, không phải lâu: màn phân tích có linh vật, fun fact, có giới hạn thời gian và nút thử lại.
5. Tôn trọng quyền riêng tư: xin quyền có giải thích trước, không giữ ảnh khi không cần.

## Accessibility & Inclusion

- Không tắt phóng chữ của hệ điều hành; giới hạn bằng `maxFontSizeMultiplier`: nội dung 2.0×, tiêu đề và nút 1.5×, nhãn điều hướng, chip, badge 1.3×.
- Bố cục tự đổi khi cỡ chữ lớn hơn khoảng 1.3×, ví dụ 4 nút FSRS thành lưới 2×2.
- Vùng chạm tối thiểu 48dp. Dùng vùng an toàn của thiết bị, không gán cứng số đo.
- Cảnh báo luôn có icon và chữ, không chỉ dựa vào màu.
- Chữ trắng trên nút cam thấp hơn chuẩn tương phản WCAG: đánh đổi có chủ đích, bù bằng chữ tối thiểu 17px, Nunito 800, viết hoa. Ghi rõ trong luận văn.

## Evidence on Hand

- Đặc tả và quyết định thiết kế: `d:\Luận văn\WordScape_Spec_va_Design_Decisions.docx` (ngoài repo)
- Quy tắc nghiệp vụ: [docs/business/business-rules.md](docs/business/business-rules.md)
- Trạng thái và enum: [docs/business/enum.md](docs/business/enum.md)
- Vai trò và quyền: [docs/architecture/rbac-matrix.md](docs/architecture/rbac-matrix.md)
- User stories: [docs/requirements/user-stories.md](docs/requirements/user-stories.md)

## Chưa chốt

- Ngày nộp và ngày bảo vệ luận văn.
- Ngưỡng số cho tiêu chí nghiệm thu, ví dụ thời gian phản hồi AI, tỷ lệ nhận diện đúng.
- Từ tài liệu gốc, chuyển sang giai đoạn 2: tài liệu 10/12 dùng Express, tài liệu 20/12 dùng NestJS, Clean Architecture, Modular Monolith, TypeScript, Prisma, PostgreSQL, Redis. App `FE_Wordscape` hiện tạo bằng JavaScript và chưa có Expo Router, không khớp tài liệu.
