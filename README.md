# Portfolio — Tran Quoc Dung

Website tĩnh (HTML + JS), chạy trên GitHub Pages, không cần build.

```
index.html      giao diện (thường không cần sửa)
app.js          code hiển thị (thường không cần sửa)
data.js         ← TOÀN BỘ NỘI DUNG: sửa file này
assets/         ảnh: avatar.jpg, logo dự án...
```

## Đưa lên GitHub Pages (làm 1 lần)

1. Đăng nhập GitHub → **New repository**.
2. Đặt tên repo **chính xác** là `<username>.github.io`
   (với tài khoản `tqdungnb9x` → `tqdungnb9x.github.io`). Chọn **Public** → Create.
3. Trong repo mới: **Add file → Upload files** → kéo thả *toàn bộ nội dung* thư mục này
   (index.html, app.js, data.js, README.md và thư mục assets) → **Commit changes**.
4. Vào **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
5. Chờ 1–2 phút, mở `https://tqdungnb9x.github.io`.

> Muốn địa chỉ kiểu `jasontran.github.io` thì username GitHub phải là `jasontran`
> (đổi tên ở Settings → Account → Change username, hoặc tạo tài khoản mới).
> Muốn tên miền riêng (vd `dungtran.dev`): mua tên miền rồi điền vào Settings → Pages → Custom domain.

## Sửa nội dung

Sửa trực tiếp trên web: mở `data.js` trong repo → bấm biểu tượng ✏️ → sửa → **Commit changes**.
Trang tự cập nhật sau khoảng 1 phút.

| Muốn làm | Sửa ở đâu trong `data.js` |
|---|---|
| Đổi avatar | Upload ảnh mới vào `assets/`, đổi `profile.avatar` |
| Thêm/sửa link (LinkedIn, GitHub...) | `profile.links` |
| Đổi tiêu đề, giới thiệu, 4 con số nổi bật | `views.mobile` / `views.lead` |
| Thêm dự án | Copy một khối `{ id: ... }` trong `projects`, đổi `id` và nội dung |
| Xóa dự án | Xóa nguyên khối `{ ... },` |
| Dự án hiện ở bản nào | `views: ["mobile"]`, `["lead"]` hoặc `["mobile","lead"]` |
| Ẩn icon trên điện thoại | thêm `onPhone: false` |
| Thêm link tải app | `stores: [ { url: "https://apps.apple.com/..." }, { url: "https://play.google.com/..." } ]` |
| Icon thật của app | **Tự động** nếu có link App Store (lấy khi mở trang, lưu cache 7 ngày) |
| Icon cho app chỉ có Google Play / đã gỡ khỏi store | lưu ảnh vào `assets/`, thêm `logo: "assets/ten-logo.png"` (logo luôn được ưu tiên) |
| Tô đậm chữ trong highlights | bọc bằng `**...**` |
| Kỹ năng | `skills.mobile` / `skills.lead` |
| Kinh nghiệm | `career` |
| Học vấn, chứng chỉ, giải thưởng | `credentials` (cột thứ 3 là link, không bắt buộc) |

Thứ tự dự án trên trang = thứ tự trong file. Điện thoại hiện tối đa 12 icon đầu tiên.

**Lỗi thường gặp:** trang trắng sau khi sửa → thường do thiếu dấu phẩy `,` giữa các khối
hoặc thiếu dấu ngoặc kép `"`. Mở trang, bấm F12 → tab Console để xem dòng bị lỗi.

## Xem thử trên máy

Mở `index.html` bằng trình duyệt (double-click) là xem được.
