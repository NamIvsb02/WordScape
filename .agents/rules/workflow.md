---
trigger: always_on
description: Quy trình làm việc chung cho toàn repo, gồm Git, commit, báo cáo và chuẩn Markdown.
---

# Quy trình làm việc

Bổ sung cho `AGENTS.md`. Áp dụng cho toàn bộ repository.

## Git

- Mô hình nhánh: Git Flow, chi tiết ở mục "Nhánh theo Git Flow" bên dưới. Không commit trực tiếp lên `main` hay `develop`.
- Commit message tiếng Anh theo Conventional Commits: `<type>(<scope>): <mô tả>`, type gồm `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`. Dòng đầu dưới 72 ký tự, thể mệnh lệnh.
- Agent không tự ý commit, push, tạo PR. Mặc định chỉ gợi ý commit message.
- Khi người dùng yêu cầu commit: đưa danh sách file và commit message, chờ người dùng duyệt rồi mới chạy. Push cần duyệt riêng sau commit.
- Không thêm tên ai làm người đóng góp: không `Co-authored-by`, `Signed-off-by`, dòng ghi nhận AI; không sửa mục contributors, authors trong file nào; không đổi `git config user.name`, `user.email`.
- Không force push, không `reset --hard`, không xóa nhánh, không sửa lịch sử đã push.
- Không commit `.env`, file bí mật, `node_modules`, thư mục build, `.playwright-cli/`.

## Nhánh theo Git Flow

| Nhánh | Tách từ | Gộp vào | Dùng cho |
| --- | --- | --- | --- |
| `main` | | | Bản đang chạy production. Mỗi commit trên `main` là một phiên bản, gắn tag `vX.Y.Z` |
| `develop` | `main`, một lần lúc đầu | | Nhánh tích hợp, chứa tính năng đã xong cho bản kế tiếp |
| `feature/<mô-tả-ngắn>` | `develop` | `develop` | Tính năng mới. Cũng dùng tiền tố `fix/`, `docs/`, `chore/` cho lỗi chưa lên production, tài liệu, việc lặt vặt; cùng luật với `feature/` |
| `release/X.Y.Z` | `develop` | `main` và `develop` | Chuẩn bị phát hành. Chỉ sửa lỗi, cập nhật số phiên bản, tài liệu phát hành; không thêm tính năng |
| `hotfix/X.Y.Z` | `main` | `main` và `develop` | Sửa lỗi gấp trên production |

- Mọi thay đổi vào `main` và `develop` đi qua Pull Request. PR của `feature/*` nhắm vào `develop`.
- Gộp `release/*`, `hotfix/*` vào `main` xong thì gắn tag `vX.Y.Z` trên `main`, rồi gộp ngược về `develop`. Đang có `release/*` mở thì gộp hotfix vào nhánh release đó thay cho `develop`.
- Số phiên bản theo SemVer: lỗi tăng `Z`, tính năng tăng `Y`, thay đổi phá tương thích tăng `X`.
- Gộp bằng merge commit, không squash và không rebase `main`, `develop`, `release/*` để giữ lịch sử nhánh.
- Tạo nhánh, gộp nhánh, gắn tag, push tag đều phải xin phép như commit và push. Xóa nhánh đã gộp do người dùng tự làm.

## Trước khi sửa

- Đọc file đích và code xung quanh. Bám đúng cách viết đang có.
- Thay đổi chạm tới contract dùng chung FE và BE thì cập nhật `docs/api-spec/api-spec.md` cùng lúc.
- Code thực tế lệch tài liệu `approved` thì báo và hỏi, không tự sửa bên nào.

## Báo cáo khi xong

1. File đã tạo, sửa, xóa.
2. Đã kiểm tra gì và kết quả. Chưa kiểm tra được thì nói rõ lý do.
3. Việc còn lại, điểm cần người dùng quyết.
4. Gợi ý commit message.

## Markdown

- Tiếng Việt có dấu, câu ngắn. Bảng dùng khi so sánh từ 3 thuộc tính trở lên.
- Link nội bộ dùng đường dẫn tương đối.
- Tài liệu quyết định giữ frontmatter `status`, cập nhật `updated` khi sửa.

## Agent và đồng bộ

- Nguồn của rules, skills, subagents là `.agents/`. Thư mục `.claude/rules`, `.claude/skills`, `.claude/agents` và `.claude/settings.json` được sinh tự động.
- Chỉ sửa trong `.agents/` hoặc `scripts/agents/`, rồi chạy `node scripts/sync-agents.mjs`. Không sửa tay file sinh ra trong `.claude/`.
