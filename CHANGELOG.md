# Nhật ký thay đổi

Ghi lại mỗi bản đã sửa và nâng cấp những gì.

**Cách đánh số:** số đầu là **đợt**, số sau là lần sửa trong đợt đó.
- **v1.x** = đợt 1 (Tra lệnh, Thiết bị, Đối chiếu). Mỗi lần kiểm tra, sửa lỗi, nâng cấp: v1.0 → v1.1 → v1.2…
- **v2.0** = khi bắt đầu đợt 2 (Học). Đợt 1 phải sửa xong hoàn chỉnh trước.
- Số bản trùng với `PHIEN_BAN` trong `sw.js` (ví dụ `sotay-v1.2`).
- Bản v4, v5, v6 trong lịch sử commit là cách đánh số cũ: v4 = v1.0, v5 = v1.1, v6 = v1.2.

**Cách đọc:** mỗi lỗi đã sửa ghi **sai thế nào → đúng ra sao**, kèm nguồn (tên manual, trang). Số trang là thứ tự trang trong file PDF.

---

## v1.2: 14/12/2026

- Thêm file nhật ký thay đổi này.
- Trang chủ app có ô **"Có gì mới ở bản này"**, bấm vào là tới trang vừa sửa.
- Đổi cách đánh số bản sang v1.x cho đợt 1 (xem đầu trang).

---

## v1.1: 14/12/2026 (nâng cấp trang Thiết bị và sửa lỗi số liệu)

### Nâng cấp

**1. Trang Thiết bị thành "tờ nhớ nhanh".** Trước đây mỗi trang chỉ có vài dòng giới thiệu và danh sách lệnh. Nay mỗi trang có 5 khối cố định:

| Khối | Nội dung |
|---|---|
| 🧠 Nhớ nhanh | Bảng 5 dòng: thông số và chân cần nhớ. Có cột FX3U và cột Xinje, khác nhau ở đâu thấy ngay |
| ✅ 4 bước cho chạy | Đúng thứ tự làm ngoài tủ điện: đấu → kiểm tra → viết chương trình → thử |
| Mạch thử | 1–5 dòng ladder để thử thiết bị. Mạch nút nhấn và mạch xi lanh **bấm mô phỏng được** |
| 📘 Lệnh chính | 4–7 lệnh cốt lõi; lệnh nâng cao để ở dòng "Xem thêm" |
| ⚠ Đấu dây & bẫy · 🔍 Dò lỗi | Hai hộp thu gọn. Dò lỗi xếp theo thứ tự kiểm tra 1 → 2 → 3 |

**2. Thêm trang thứ 7: Analog & nhiệt độ.** Gồm cảm biến 4–20 mA, 0–10 V, module XD-E4AD, FX3U-4AD, analog có sẵn trên KW3U, quy đổi và PID.

**3. Ba bộ tính gắn đầu trang:**
- **Servo:** đổi mm ⇄ số xung, tốc độ → tần số. Viết sẵn dòng lệnh `DRVI` / `DDRVI`, báo khi vượt 100 kHz.
- **Biến tần:** đổi địa chỉ Modbus kiểu 4xxxx ra Hex và thập phân. Viết sẵn dòng lệnh `REGR` / `ADPRW`.
- **Analog:** đổi số thô ra giá trị thật. Có sẵn mẫu Xinje 0–16383, FX3U-4AD 0–16000, KW3U 0–4000.

**4. Nút "Quên nhanh"** ở trang danh sách thiết bị mở thẳng hộp dò lỗi:
- Nút Stop thường đóng viết LD hay LDI?
- Analog đọc ra 0?
- SD160 = 101?
- HMI treo "communicating"?
- Servo không quay?
- Đèn Y sáng mà van không hút?

**5. Tìm kiếm ra cả mục dò lỗi.** Ví dụ gõ "communicating" là ra mục dò lỗi HMI.

**6. Phần PLC FX3U Trung Quốc (KW3U, KK3U)** trên mỗi trang thiết bị ghi những chỗ khác FX3U thật.

### Lỗi đã sửa

| # | Chỗ sai | Sai thế nào | Đúng ra sao | Nguồn |
|---|---|---|---|---|
| 1 | Trang Biến tần, lệnh Modbus | Ghi FX3U chạy Modbus được bằng card **FX3U-485-BD** | Chỉ adapter **FX3U-485ADP-MB** hoặc 232ADP-MB chạy MODBUS, và FX3U phải đời 2.40 trở lên. Card 485-BD không chạy | FX Data Communication (JY997D16901) tr.40, tr.52 |
| 2 | Lệnh Analog (Xinje) | Ladder chỉ có `MOV ID10000 D0`, không nhắc bật kênh | Phải bật **Y10000–Y10003** (công tắc kênh), không bật thì đọc ra 0. X10000 là cờ lỗi kênh. Cài module xong phải **tắt/bật nguồn PLC** | XD Expansion Modules tr.38, tr.53, tr.57 |
| 3 | Bảng đổi địa chỉ, dòng X/Y của FX3U | X0–X377, Y0–Y377 | **X0–X367, Y0–Y367** (mỗi loại 248 điểm, tổng vào/ra 256) | FX3 Programming (JY997D16601) tr.90 |
| 4 | Bảng đổi địa chỉ, dòng X/Y của Xinje | XD3: X0–X77, Y0–Y77 | XD3 lớn nhất chỉ có **X0–X43, Y0–Y27**. XD3-16T-E: X0–X7, Y0–Y7 | XD/XL Instruction Manual tr.22 |
| 5 | Lệnh PID (FX3U) | Vùng tham số luôn 25 ô | 25 ô là bình thường; **29 ô** nếu dùng tự dò thông số kiểu limit cycle (để trống D100–D128) | FX3 Programming tr.478 |
| 6 | Lệnh tự giữ (AND/OR) | Chỉ có một ghi chú nhỏ về nút Stop | Thêm vào "lỗi hay gặp": nút Stop đấu thường đóng mà viết `ANI X1` thì máy **không chạy được**; phải viết `AND X1` | Quy tắc đấu dây an toàn |
| 7 | Bẫy khi chuyển hãng | Chưa nói gì về PLC nhái | Thêm bẫy "Chép chương trình giữa FX3U thật và PLC nhái": kiểm tra 5 thứ (vùng giữ, analog, RS485, xung, đếm tốc độ cao) | Manual KW3U tr.4–12 |

### Số liệu mới đưa vào (đã đối chiếu)

- **FX3U:** nguồn 24V cảm biến 400/600 mA; ngõ ra relay 2 A/điểm, transistor 0,5 A/điểm; xung Y000–Y002 tới 100 kHz; D8348/D8349 tăng/giảm tốc; C251 2 pha tới 50 kHz; vùng giữ D200–D7999. (FX3U Hardware tr.65, 69, 71, 44; FX3 Positioning tr.27, 93)
- **Xinje:** nguồn 24V cảm biến 200/400 mA; ngõ ra relay 3 A, transistor 0,3 A/điểm; xung Y0, Y1 tới 100 kHz; X0, X1 đếm 2 pha tới **50 kHz** (1 pha 80 kHz); SD160: 101 = hết thời gian chờ, 180 = lỗi CRC, 401 = sai địa chỉ. (XD/XL Hardware tr.97, 116, 126, 131; Instruction tr.336)
- **HMI TouchWin Pro:** mật khẩu nạp mặc định 123456; tích "Allow project upload" để sau này đọc ngược project. (TS Software Manual tr.19)
- **KW3U/KK3U:**
  - xung Y0, Y1 tới 200 kHz; Y2, Y3 tới 50 kHz;
  - đếm tốc độ cao tới 20 kHz;
  - analog vào D6030–D6035, ra D7030, D7031 (0–4000);
  - RS485 mặc định 19200, 7 bit, Even, 1; gạt về STOP là cổng tự quay về giao thức nạp chương trình.
  - Nguồn: manual KW3U tr.8, tr.10.

### Còn chưa kiểm chứng

- Ý nghĩa ô "số ô" của lệnh `ADPRW` (FX3U) với từng mã hàm Modbus: cần manual FX3 MODBUS riêng (JY997D26201).
- Địa chỉ thanh ghi biến tần (H2000, H2001, H2103) chỉ là ví dụ: mỗi hãng biến tần khác nhau.
- Tùy chọn đổi thứ tự 2 word (số 32 bit) trên HMI TouchWin Pro.

---

## v1.0: 13/12/2026 (bản đầu đăng lên GitHub)

- 55 lệnh, mỗi lệnh có cú pháp FX3U và Xinje đặt cạnh nhau, ladder ví dụ, dạng lệnh IL, lỗi hay gặp.
- 26 lệnh cơ bản có ladder mô phỏng bấm thử được.
- 6 trang thiết bị (danh sách lệnh theo thiết bị).
- Đối chiếu: đổi địa chỉ, cờ hệ thống, bẫy khi chuyển hãng, thao tác phần mềm.
- Tìm kiếm có dấu/không dấu, chọn hãng, đánh dấu ★, dùng được khi không có mạng.
