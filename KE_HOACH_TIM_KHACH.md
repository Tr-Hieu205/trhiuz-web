# Bộ Kịch Bản & Quy Trình Tìm Khách Landing Page (Vốn 0đ)

Tài liệu này giúp bạn đi từ số 0 đến những đơn hàng đầu tiên trong 1–3 tuần mà không cần chạy quảng cáo.

---

## Phần 1: 4 bước cài đặt 1 lần trước khi đi chào khách (15 phút)

### Bước 1: Kích hoạt thông báo khách 24/7 (kể cả khi tắt máy tính)
1. Vào https://web3forms.com/ -> nhập địa chỉ Email bạn đang dùng trên điện thoại -> bấm **Create your Access Key**.
2. Mở Email -> copy chuỗi `access_key` (dạng `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).
3. Mở file `assets/site-config.js` trong thư mục `d:\Tr_Hiuz\KT` và điền 3 dòng:
   - `web3formsKey`: dán key vừa lấy.
   - `zaloUrl`: `https://zalo.me/<so-dien-thoai-cua-ban>`
   - `facebookUrl`: `https://m.me/<username-facebook-cua-ban>`
4. Bật thông báo Gmail / Zalo / Messenger trên điện thoại. Từ lúc này, bất kỳ ai điền form trên web đều báo chuông ngay lập tức 24/7.

### Bước 2: Đưa web lên mạng miễn phí (chọn 1 trong 2 cách)
- **Cách 1 (1 lệnh GitHub Pages bằng tài khoản GitHub đã đăng nhập sẵn của bạn)**:
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\tools\setup-and-deploy.ps1 -Web3FormsKey "<KEY>" -ZaloPhone "<SDT>" -FacebookUsername "<FB>" -WhatsAppNumber "<SDT>" -Deploy
  ```
- **Cách 2 (Kéo thả không dùng lệnh)**: Kéo thả cả thư mục `d:\Tr_Hiuz\KT` lên https://app.netlify.com/drop hoặc đẩy lên GitHub rồi nối với https://vercel.com/ (miễn phí, có HTTPS sẵn).
- Sau khi deploy, lưu lại đường link bản Việt (`.../`) và bản Anh (`.../en/`).

### Bước 3: Kiểm tra thực tế
Mở link web bằng chính điện thoại của bạn -> điền thử Form báo giá -> xác nhận thấy Email báo về điện thoại trong 5 giây -> bấm thử nút Zalo và Messenger.

---

## Phần 2: Kịch bản đăng bài tìm khách trên Facebook Groups & Threads

Tìm các nhóm: *Cộng đồng chủ quán Cafe / F&B*, *Hội chủ Spa - Thẩm mỹ*, *Cộng đồng kinh doanh Online*, *Cộng đồng Freelancer Việt Nam*, *Nhóm khởi nghiệp / Kinh doanh nhỏ*.
Mỗi ngày đăng 1–2 bài chia sẻ thật, không spam cùng lúc nhiều nhóm để tránh khóa nick.

### Mẫu bài đăng 1 (Tặng bản dựng thử 24h — tỷ lệ phản hồi cao nhất)
> Mình nhận thiết kế & code Landing Page gọn nhẹ cho quán cà phê, tiệm bánh, spa hoặc shop bán hàng (bàn giao 2–3 ngày, không mất phí hosting hàng tháng).
>
> Điểm khác với web kéo thả nặng máy:
> - Mở dưới 1 giây trên 4G điện thoại
> - Gắn sẵn nút Zalo, Messenger và Form báo khách qua Email 24/7
> - Bàn giao toàn bộ mã nguồn
>
> Mình có làm sẵn 3 trang mẫu chạy thật ở link dưới bình luận để mọi người bấm xem thử.
> Tuần này mình nhận 2 slot giá mở hàng 1.500.000đ trọn gói. Anh/chị nào cần cứ bình luận ngành hàng, mình dựng trước bản nháp trang đầu gửi xem trong 24h, ưng bố cục mới làm tiếp ạ.

### Mẫu tin nhắn chào trực tiếp (Cold Outreach — gửi 10–15 shop/ngày)
Tìm các quán cafe, tiệm bánh, spa, nha khoa có fanpage đẹp nhưng chưa có website hoặc web cũ bị vỡ trên điện thoại. Nhắn ngắn gọn, lịch sự:

> Chào shop [Tên Shop], mình vừa xem trang bên mình thấy hình ảnh sản phẩm rất chỉnh chu, nhưng chưa thấy link website tổng hợp menu/bảng giá để khách xem nhanh và đặt lịch.
>
> Mình chuyên làm Landing Page gọn nhẹ mở mượt trên điện thoại (gắn sẵn nút Zalo/Messenger, không tốn phí hosting hàng tháng). Mình gửi kèm 1 trang mẫu mình vừa làm cho ngành [Cà phê/Tiệm bánh/Cửa hàng]: [Dán link demo].
>
> Nếu bên mình quan tâm, mình có thể dựng thử miễn phí 1 bản nháp trang đầu bằng ảnh của shop để bên mình xem trước, ưng mới tính chuyện hợp tác ạ.

---

## Phần 3: Quy trình chốt khách & làm đơn cùng AI

Khi có khách nhắn tin:
1. Hỏi khách 4 câu ngắn:
   - Tên thương hiệu & ngành hàng?
   - Có sẵn menu / bảng giá / ảnh chụp điện thoại chưa?
   - Muốn khách bấm vào nút nào nhất (Zalo, Messenger, hay Form đặt lịch)?
   - Gói phù hợp (1.5tr trang đơn hay 2.8tr nhiều trang)?
2. Dán toàn bộ thông tin khách vừa gửi vào khung chat này với tôi -> tôi sẽ dựng bản nháp Landing Page hoàn chỉnh cho bạn trong 10–15 phút.
3. Bạn gửi bản nháp cho khách xem -> khách đồng ý thì cọc 50% -> hoàn thiện chỉnh sửa -> bàn giao link & thu 50% còn lại.

---

## Phần 4: Mở rộng sang thị trường Quốc tế (Fiverr / Upwork)

Bản tiếng Anh đã tạo sẵn tại `en/index.html` cùng 3 trang demo tiếng Anh trong `en/demos/`. Xem đầy đủ hồ sơ Fiverr Gig, Upwork Bio và 3 mẫu Proposal copy-paste trong [KE_HOACH_QUOC_TE.md](KE_HOACH_QUOC_TE.md).
