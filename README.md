# TrHiuz Web — Portfolio Dịch Vụ Thiết Kế Landing Page (VN & EN)

Bộ mã nguồn website giới thiệu dịch vụ thiết kế & lập trình Landing Page trọn gói (bản tiếng Việt tại `index.html`, bản tiếng Anh tại `en/index.html`), kèm 6 trang demo chạy thật cho 3 ngành hàng (Cà phê, Tiệm bánh, Cửa hàng nội thất).

## Cấu trúc chính
- `index.html`: Trang Portfolio chính bằng tiếng Việt (`#services`, `#demos`, `#process`, `#pricing`, `#faq`, `#contact`).
- `en/index.html`: Phiên bản tiếng Anh cho khách quốc tế / Fiverr / Upwork.
- `demos/` & `en/demos/`: 3 trang mẫu chạy thật cho từng thị trường (`cafe`, `bakery`, `shop`), có link quay lại form báo giá và tự động điền sẵn mẫu tham khảo.
- `assets/site-config.js`: File duy nhất chứa `web3formsKey`, `zaloUrl`, `facebookUrl`, `whatsappUrl`, `fallbackEmail`.
- `assets/contact-form.js`: Kiểm tra hợp lệ đầu vào, gửi form qua Web3Forms về email 24/7, và đọc query `?demo=` / `?pkg=`.
- `KE_HOACH_TIM_KHACH.md`: Quy trình cài đặt 15 phút và kịch bản chào khách tại Việt Nam.
- `KE_HOACH_QUOC_TE.md`: Bộ hồ sơ Fiverr Gig, Upwork Profile và Proposal tiếng Anh.
- `tools/setup-and-deploy.ps1`: Script điền cấu hình và đẩy thẳng lên GitHub Pages qua `gh`.

## Chạy xem trước trên máy
```powershell
npx serve .
```
Hoặc:
```powershell
python -m http.server 8080
```
Mở `http://localhost:8080` để xem bản Việt và `http://localhost:8080/en/` để xem bản Anh.
