# Dalendar — Lịch cá nhân & Mùa thi

Trang web lịch cá nhân tĩnh (1 file HTML duy nhất, không database), hiển thị theo từng tuần (Thứ 2 – Chủ nhật) với giao diện sticker planner tông hồng pastel và chú thỏ ngủ.

## Tính năng chính

- **3 loại lịch với 3 màu riêng biệt:**
  - **Lịch thông thường** (Xanh trời): lặp lại hàng tuần, hỗ trợ ngày kết thúc (`until`) và danh sách ngày nghỉ ngoại lệ (`excludeDates`).
  - **Lịch quan trọng** (Đỏ hồng + viền nổi bật): các mốc thi/sự kiện quan trọng, **luôn hiển thị** ở thẻ đếm ngược trên Header và khu vực **Lịch quan trọng** ở cột phải dù chưa đến ngày. Bấm vào từng mục sẽ nhảy thẳng tới tuần và ngày đó.
  - **Lịch phát sinh** (Tím nhạt): các sự kiện đột xuất theo ngày cụ thể.
- **Hiển thị theo tuần:** Tự mở vào tuần chứa ngày hôm nay; hỗ trợ chuyển tuần (`Tuần trước` / `Hôm nay` / `Tuần sau`), chuyển ngày (`‹` / `›` hoặc phím mũi tên `←` / `→`).
- **Quy đổi Kíp học/thi:** Kíp 1 (`07:00`), Kíp 2 (`09:30`), Kíp 3 (`12:30`), Kíp 4 (`15:00`), Kíp 5 (`17:30`).
- **Lưu dấu tick tại chỗ:** Lưu vào `localStorage` của trình duyệt theo khóa `ngày|loại|giờ|tên việc` nên không bị lệch khi thêm/sửa lịch.

## Cấu trúc thư mục

- `index.html`: File chính chứa giao diện HTML/CSS/JS, cấu hình Web App (`apple-mobile-web-app-capable`, `apple-touch-icon`) và dữ liệu `window.SCHEDULE_DATA` (tự động thích ứng Sáng/Tối và tương thích iOS Safari / Add to Home Screen).
- `manifest.webmanifest`: Cấu hình PWA (`display: standalone`, tên app `Cậu chủ`) cho iPhone/Android khi thêm ra màn hình chính.
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`: Bộ logo & icon chú thỏ trên nền gradient tối.

## Cách cập nhật lịch

Chỉnh sửa trực tiếp `window.SCHEDULE_DATA` trong `index.html`:

1. **Thêm/sửa lịch thông thường:** cập nhật `recurringNormal` cho lịch lặp hàng tuần (`weekday` từ `1` = Thứ 2 đến `6` = Thứ 7, `0` = Chủ nhật; `until: "YYYY-MM-DD"` hoặc `null`), hoặc thêm vào `normalEvents` cho lịch thông thường một lần theo ngày cụ thể (`date: "YYYY-MM-DD"`).
2. **Thêm/sửa lịch quan trọng:** cập nhật mảng `importantEvents` (`date`, `shift` hoặc `start`, `title`, `room`, `tag`).
3. **Thêm lịch phát sinh:** thêm object vào mảng `adhocEvents` theo mẫu comment có sẵn trong `index.html`.

Sau đó commit và push lên nhánh `main` (`https://github.com/dav1dvu/dalendar.git`), GitHub Pages sẽ tự động cập nhật tại `https://dav1dvu.github.io/dalendar/`.
