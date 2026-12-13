# Sổ tay PLC — GX Works2 ⇄ XDPPro (bản đợt 1)

**Dùng ngay:** https://luutrufile999-wq.github.io/so-tay-plc/

> Bản đang thử nghiệm. Thấy chỗ sai, chỗ thiếu hoặc khó hiểu, xin báo tại
> [Issues → New issue](https://github.com/luutrufile999-wq/so-tay-plc/issues/new?template=bao-loi.md)
> (trong app, cuối mỗi trang lệnh có nút **📝 Báo lỗi**).

Ứng dụng web cài được lên điện thoại và máy tính (PWA). Dùng để học và tra lệnh PLC Mitsubishi FX3U và Xinje XD/XL. Cài xong thì dùng được cả khi không có mạng.

## Có gì trong đợt 1

- **Tra lệnh:** 55 lệnh hay dùng. Mỗi lệnh có:
  - cú pháp của hai hãng đặt cạnh nhau;
  - "Nói đơn giản" và "Khác nhau ở đâu";
  - ladder ví dụ, dạng lệnh (IL) có nút chép, lỗi hay gặp.
- **Mô phỏng:** 26 lệnh cơ bản có ladder bấm thử được (tiếp điểm, SET/RST, sườn, timer, counter, so sánh, MOV/ADD…).
- **Theo thiết bị:** servo/step, biến tần, encoder, cảm biến, relay/xi lanh, HMI.
- **Đối chiếu:** đổi địa chỉ, cờ hệ thống, bẫy khi chuyển hãng, thao tác phần mềm.
- **Chung:** tìm kiếm gõ có dấu hoặc không dấu đều được, chọn hãng FX3U / Xinje / Cả hai, đánh dấu ★ lệnh hay xem.
- **Học:** khung 14 bài đã có, nội dung soạn ở đợt 2.

## Chạy thử trên máy

Cách 1: mở thẳng `index.html` bằng trình duyệt. Mọi thứ chạy được, chỉ không có chế độ offline và không cài được như app.

Cách 2: chạy máy chủ nhỏ để thử đủ tính năng. Gõ trong thư mục `so-tay\app`:

```powershell
python -m http.server 8765
```

Rồi mở `http://localhost:8765`.

## Đưa lên GitHub Pages (miễn phí, mở được ở mọi nơi)

1. Tạo repository mới trên GitHub, ví dụ `so-tay-plc`. Chọn **Public**, vì GitHub Pages miễn phí cần repo công khai.
2. Đưa **toàn bộ nội dung thư mục `app`** lên gốc của repository: `index.html` phải nằm ngay ngoài cùng. Có hai cách:
   - Kéo thả trên trang web: *Add file → Upload files*.
   - Dùng git:
     ```powershell
     git init
     ```
     ```powershell
     git add .
     ```
     ```powershell
     git commit -m "So tay PLC dot 1"
     ```
     ```powershell
     git branch -M main
     ```
     ```powershell
     git remote add origin https://github.com/<ten-ban>/so-tay-plc.git
     ```
     ```powershell
     git push -u origin main
     ```
3. Trên GitHub: *Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save*.
4. Chờ 1–2 phút, trang sẽ có địa chỉ `https://<ten-ban>.github.io/so-tay-plc/`.
5. Cài lên điện thoại:
   - Android (Chrome): mở địa chỉ trên → menu ⋮ → *Thêm vào màn hình chính / Cài đặt ứng dụng*.
   - iPhone (Safari): nút Chia sẻ → *Thêm vào MH chính*.

## Khi sửa nội dung

- Dữ liệu lệnh nằm trong thư mục `data/`:
  - `lenh-1…5`: các lệnh, chia theo nhóm.
  - `doi-chieu.js`: các bảng đối chiếu.
  - `chung.js`: nhóm lệnh, thiết bị, danh sách bài học.
- Sau mỗi lần sửa, mở `sw.js` và tăng số phiên bản (`sotay-v1` → `sotay-v2`). Như vậy điện thoại đã cài sẽ tải bản mới.

## Nguồn và độ tin cậy

- **Cú pháp Xinje:** đối chiếu với *XD/XL Series PLC Instruction Manual* và *Positioning Manual* của Xinje.
- **Cú pháp FX3U:** theo quy ước lệnh của Mitsubishi FX3U (GX Works2). Phần chi tiết tham số **chưa đối chiếu lại với manual Mitsubishi**, vì lúc soạn không tải được tài liệu gốc.
- Địa chỉ Modbus của biến tần, ô bộ nhớ của module analog chỉ là ví dụ: tra manual thiết bị thật.
- Mọi chương trình hãy chạy thử trên máy thật trước khi dùng cho sản xuất.
