# diu-mat: theme dịu mắt cho Claude

Theme cho tab Code của ứng dụng Claude Desktop (và app di động), tông Everforest Light:
khung chat trắng đen đơn giản (trắng ngà dịu), thanh menu bên trái xanh ngọc xám đậm hơn,
chữ đen than, độ đậm medium, cỡ 17, giãn dòng 28, tin nhắn có khung bo tròn
màu riêng. Giúp đỡ mỏi mắt khi làm việc lâu. Theme không áp dụng cho terminal.

## Cài đặt

Trong một phiên Claude Code ở terminal:

```
/plugin install diu-mat --marketplace Kenvin88/my-repo
```

Hoặc từ shell:

```bash
claude plugin install diu-mat --marketplace Kenvin88/my-repo
```

Trả lời `y` để thêm marketplace, rồi chọn phạm vi **user** để theme áp dụng cho mọi phiên.

Trong ứng dụng desktop (nơi `/plugin` không chạy): bấm dấu + cạnh ô nhập tin, chọn
Plugins, Add marketplace với `Kenvin88/my-repo`, rồi Add plugin.

Repo này là private: máy cài phải có quyền đọc repo trên GitHub và đã có thông tin đăng nhập
git cho github.com (SSH key, hoặc `gh auth login` rồi `gh auth setup-git`).

## Chỉnh màu

Màu và cỡ chữ nằm trong `hooks/register.ts`.
