# Số Phận Vĩ Nhân

Sống một đời vĩ nhân — quyết định của bạn viết nên số phận.

Game web tĩnh (HTML/CSS/JavaScript thuần, không cần build): vào vai 5 vĩ nhân Việt
(Hồ Chí Minh, Trần Hưng Đạo, Hai Bà Trưng, Quang Trung, Lý Thường Kiệt), mỗi người
5 chương × 4 cổng — Quyết Định, Tri Thức, Đổi Vận và Sự kiện xếp kim cương theo lượt
(xếp hụt mất lượt, đối thủ có tuyệt chiêu riêng) — với 4 chỉ số
Trí Tuệ / Dũng Khí / Nhân Tâm / Vận Mệnh thành năng lực thật, kỹ năng tiểu sử và
thừa kế kỹ năng, shop xu công trạng, nhiệm vụ tuần/tháng, 25 kỷ vật, 20 kết thúc,
Sử Liệu và Bảo tàng. Chương tuổi thơ có trò dân gian ô ăn quan chơi với bạn làng
(sự kiện phụ, không chặn tiến trình). Tiến độ lưu trong localStorage của trình duyệt.

## Chạy thử

Mở `index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
python3 -m http.server 8000
```

rồi mở http://localhost:8000

## Cấu trúc

- `index.html` — khung trang và các màn hình (đã gắn Vercel Web Analytics,
  `og:image` tuyệt đối, `manifest.json` cho PWA)
- `styles.css` — giao diện pixel art 16-bit
- `data1.js`, `data2.js` — dữ liệu nhân vật, chương, cổng, kết thúc
- `s1p0.js`–`s1p2.js`, `s2.js`, `s3p0.js`–`s3p2.js`, `s4.js` — engine game,
  sự kiện xếp kim cương, ô ăn quan (JS tách thành các file < 78KB, nạp theo
  đúng thứ tự trong `index.html`; sửa trực tiếp các file này khi làm tiếp
  trong repo)
- `assets/` — banner `hero.jpg` (bản nén 1280px, giữ nguyên bản này),
  chân dung và mô hình cắt nền nhân vật chính `char-*.jpg` / `char-*-cut.webp`,
  ảnh chương `<nhân vật>-<chương>.webp`, sprite đi bộ `walk/*.webp`,
  panorama `scenes/`, icon PWA
- `assets/foes/` — 25 sprite pixel chibi của 25 đối thủ từng chương
  (`<art>.webp`, nền trong suốt, mặt quay trái; khóa `art` khai trong JS)

## Quy tắc khi làm tiếp

- **Giữ nguyên hình 5 nhân vật chính gốc** (banner, chân dung, mô hình cắt nền,
  ảnh chương, sprite đi bộ): không vẽ lại/thay hình khi đổi cơ chế chơi.
  Chỉ đối thủ mới dùng sprite pixel trong `assets/foes/`.
- Không phá dữ liệu người chơi đã lưu: giữ các khóa localStorage hiện có
  (xu công trạng, trang bị, kỷ vật, kết thúc, kỹ năng thừa kế...), thêm tính
  năng mới thì cộng thêm khóa/migration, không xóa.
- Trò phụ (ô ăn quan...) là điểm nhấn theo giai đoạn đời, tối đa một trò cho
  mỗi giai đoạn, thưởng quy về xu/Trí Tuệ/XP chung; trục chính vẫn là
  câu chuyện + câu hỏi + xếp kim cương ở sự kiện chương.
- Kiểm tra khổ điện thoại 390px không tràn ngang, nút chạm đủ lớn.

## Deploy

Repo này nối với Vercel (project `sophanvinhan`): **push lên nhánh `main` là
Vercel tự deploy** bản live. Không cần lệnh deploy riêng.

Bản gốc phát triển trên Muse (artifact `s-ph-n-v-nh-n`); khi đồng bộ từ bản
đó sang repo, export file HTML rồi chạy script dựng site (tách CSS/JS, thay
ảnh nhúng bằng file trong `assets/`, giữ `hero.jpg` nén sẵn của repo) thay vì
chép đè thủ công.

## Bản live

- https://sophanvinhan.vercel.app (bản chính thức, deploy từ repo này)
- https://muse.ai/s/s-ph-n-v-nh-n-jxz5xv4sxlqts9 (bản chia sẻ Muse,
  đồng bộ thủ công, có thể chậm hơn bản Vercel)
