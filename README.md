# Hằng Trị Liệu — Khóa Học Tự Giải Cơ & Massage Trị Liệu Tại Nhà A–Z

Web app Landing Page chuyển đổi cao cho thương hiệu **Hằng Trị Liệu** (Video HD quay cận cảnh A–Z + Cẩm nang PDF 9:16 tra cứu trên điện thoại), phục vụ 4 nhóm khách hàng trọng tâm:
- **Dân văn phòng** (cổ vai gáy, đau đầu căng thẳng)
- **Dân thể thao** (Pickleball, chạy bộ, gym — xả cơ & phục hồi sau tập)
- **Mẹ bầu** (chồng học chăm vợ bầu, cảnh báo rõ vùng/huyệt cấm thai kỳ)
- **Người lớn tuổi** (con cái xoa bóp nhẹ nhàng giúp cha mẹ ngủ ngon)

## Cấu trúc dự án
- `public/index.html`, `public/styles.css`, `public/script.js`: Mã nguồn giao diện chuẩn Responsive Mobile & Desktop.
- `public/assets/`: Bộ hình ảnh minh họa (giải phẫu điểm bó cơ, chân dung chuyên gia, kỹ thuật mẫu, hộp Home Therapy Box).
- `vercel.json`: Cấu hình triển khai tĩnh trên Vercel (`outputDirectory: "public"`).
- `server.py` & `start.bat`: Chạy xem thử cục bộ nhanh không cần cài thư viện.

## Chạy cục bộ
```bash
python server.py
```
Mở trình duyệt tại: `http://127.0.0.1:8789`

## Tùy chỉnh nhanh
Mở `public/script.js` và chỉnh đối tượng `SITE_CONFIG` (Hotline/Zalo `0782870178`, link Video xem thử YouTube Embed, URL Google Apps Script nhận đơn về Google Sheets).

## Triển khai Online
- **Production URL (Vercel):** `https://hang-tri-lieu.vercel.app`
- **Hotline / Zalo:** `0782.870.178`
