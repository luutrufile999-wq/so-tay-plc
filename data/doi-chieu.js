/* Bảng đối chiếu địa chỉ, cờ hệ thống, bẫy, thao tác phần mềm */
SOTAY.diachi = [
  { fx: 'X0–X367', xj: 'X0–X43 (XD3 lớn nhất)', y: 'Ngõ vào. Cả hai đều đánh số **bát phân** (không có X8, X9). **XD3-16T-E chỉ có X0–X7.** Module mở rộng Xinje: X10000…' },
  { fx: 'Y0–Y367', xj: 'Y0–Y27 (XD3 lớn nhất)', y: 'Ngõ ra, bát phân. **XD3-16T-E chỉ có Y0–Y7.** Module mở rộng Xinje: Y10000…' },
  { fx: 'M0–M499', xj: 'M0–M7999', y: 'Bit phụ, mất khi mất điện' },
  { fx: 'M500–M7679', xj: 'HM0–HM959', y: 'Bit **giữ khi mất điện**', bay: true },
  { fx: 'S0–S4095', xj: 'S0–S1023 / HS0–HS127', y: 'Bit trạng thái cho STL. HS giữ khi mất điện' },
  { fx: 'T0–T199 (100 ms)', xj: 'T0–T575 + TMR … K100', y: 'Timer. Xinje chọn đơn vị trong lệnh, không theo số timer', bay: true },
  { fx: 'T200–T245 (10 ms)', xj: 'TMR … K10', y: 'Timer 10 ms' },
  { fx: 'T246–T255 (cộng dồn)', xj: 'TMR_A, HT0–HT95', y: 'Timer cộng dồn / giữ khi mất điện' },
  { fx: 'T0 (giá trị)', xj: 'TD0', y: 'Giá trị đang đếm của timer. Xinje T0 chỉ là tiếp điểm', bay: true },
  { fx: 'C0–C99', xj: 'C0–C575', y: 'Counter 16 bit' },
  { fx: 'C100–C199', xj: 'HC0–HC95', y: 'Counter giữ khi mất điện' },
  { fx: 'C200–C234', xj: 'DCNT / DCNT_D', y: 'Counter 32 bit lên/xuống' },
  { fx: 'C235–C255', xj: 'HSC0…', y: 'Đếm tốc độ cao (encoder). Đọc giá trị Xinje bằng HSCD0' },
  { fx: 'C0 (giá trị)', xj: 'CD0', y: 'Giá trị đang đếm của counter', bay: true },
  { fx: 'D0–D199', xj: 'D0–D7999', y: 'Thanh ghi, mất khi mất điện' },
  { fx: 'D200–D7999', xj: 'HD0–HD999', y: 'Thanh ghi **giữ khi mất điện**. Xinje: D luôn mất khi tắt nguồn. PLC nhái KW3U chỉ giữ D200–D1999', bay: true },
  { fx: 'D8000–D8511', xj: 'SD0–SD2047', y: 'Thanh ghi hệ thống' },
  { fx: 'R, ER (bộ nhớ mở rộng)', xj: 'FD0–FD5119', y: 'Xinje FD là Flash, ghi bằng FWRT' },
  { fx: 'K4M0, K4X0, K2Y0', xj: 'DM0, DX0, DY0', y: 'Ghép 16 bit thành một số. Xinje luôn 16 bit' },
  { fx: 'D0.5', xj: 'D0.5', y: 'Bit 5 của D0' },
  { fx: 'D0Z0 (thanh ghi Z, V)', xj: 'D0[D100]', y: 'Chỉ số gián tiếp' },
  { fx: 'U0\\G10, FROM/TO', xj: 'ID10000 / QD10000', y: 'Giá trị analog của module mở rộng' },
  { fx: 'K100 / H64', xj: 'K100 / H64', y: 'Hằng số thập phân / hexa: giống nhau' },
  { fx: 'E1.5', xj: 'K tự đổi', y: 'Hằng số thực. Xinje tự đổi K/H sang số thực trong lệnh E…' }
];

SOTAY.co = [
  { fx: 'M8000', xj: 'SM0', y: 'Luôn ON khi PLC chạy' },
  { fx: 'M8001', xj: 'SM1', y: 'Luôn OFF' },
  { fx: 'M8002', xj: 'SM2', y: 'ON vòng quét đầu tiên (gán giá trị ban đầu)' },
  { fx: 'M8003', xj: 'SM3', y: 'OFF vòng quét đầu tiên' },
  { fx: 'M8011', xj: 'SM11', y: 'Xung nhịp 10 ms' },
  { fx: 'M8012', xj: 'SM12', y: 'Xung nhịp 100 ms' },
  { fx: 'M8013', xj: 'SM13', y: 'Xung nhịp 1 s' },
  { fx: 'M8014', xj: 'SM14', y: 'Xung nhịp 1 phút' },
  { fx: 'M8020 / M8021 / M8022', xj: 'SM20 / SM21 / SM22', y: 'Cờ kết quả bằng 0 / mượn / nhớ (tràn)' },
  { fx: 'M8340', xj: 'SM1000', y: 'Trục Y0 đang phát xung. Trục Y1: M8350 ↔ SM1020', bay: true },
  { fx: 'D8340 (32 bit)', xj: 'HSD0 (32 bit)', y: 'Vị trí hiện tại trục Y0. Trục Y1: D8350 ↔ HSD4', bay: true },
  { fx: 'M8029', xj: '—', y: 'FX3U: lệnh vừa chạy xong. Xinje dùng SM1000 chuyển từ ON sang OFF' },
  { fx: 'D8348 / D8349', xj: 'Tham số trong lệnh', y: 'Thời gian tăng tốc / giảm tốc trục Y0 (ms). Xinje ghi ngay trong DRVA/DRVI. PLC nhái KW3U gộp chung D8348' },
  { fx: 'D8010', xj: 'SD10', y: 'Thời gian vòng quét hiện tại' },
  { fx: 'D8013–D8019', xj: 'SD13–SD19', y: 'Giây, phút, giờ, ngày, tháng, năm, thứ' },
  { fx: '—', xj: 'SD160', y: 'Xinje: kết quả Modbus COM2 (0 = tốt, 101 = hết thời gian chờ)' }
];

SOTAY.bay = [
  { ten: 'Không có MPS / MRD / MPP', y: 'Đoạn IL có ngăn xếp chép sang XDPPro sẽ báo lỗi. Tách mỗi nhánh thành một dòng, lặp lại điều kiện chung.', lenh: 'mps' },
  { ten: 'Lệnh xung chạy theo sườn', y: 'FX3U giữ DRVA/DRVI/ZRN ON suốt lúc chạy (hay viết `OR M8340` để tự giữ). Xinje chỉ cần một sườn lên. Bỏ tự giữ, thêm `ANI SM1000`, dừng bằng `STOP Y0`.', lenh: 'drva' },
  { ten: 'Chân chiều quay không nằm trong PLSF', y: '`DPLSV D0 Y0 Y4` → `PLSF D0 K1 Y0`. Chân chiều Y4 phải cài trong PLC Config → Pulse, nếu không động cơ chỉ quay một chiều.', lenh: 'plsv' },
  { ten: 'Timer có thêm đơn vị', y: '`OUT T0 K50` → `TMR T0 K50 K100`. Đơn vị nằm trong lệnh, không nằm trong số timer.', lenh: 'tmr' },
  { ten: 'Phím tắt sườn lên khác', y: 'GX Works2: Shift+F7/F8 là sườn lên/xuống. XDPPro: Shift+F5/F6 là sườn, còn Shift+F7/F8 là SET/RST.', lenh: 'suon' },
  { ten: 'Máy dùng PLC FX3U Trung Quốc (KW3U, KK3U…)', y: 'Lập trình bằng GX Works2 như FX3U, nhưng **vùng giữ khi mất điện hẹp hơn** (KW3U: D200–D1999, M500–M999), có sẵn analog (D6030…) và RS485. Khi chuyển chương trình, kiểm tra lại các thanh ghi thông số.', lenh: 'giu-mat-dien' },
  { ten: 'Chép chương trình giữa FX3U thật và PLC nhái', y: 'Mỗi hãng nhái khác nhau. Trước khi chép, **đọc nhãn máy và manual đi kèm**, kiểm tra 5 thứ: (1) **vùng giữ** khi mất điện; (2) **analog** có sẵn ở thanh ghi nào; (3) **cổng RS485** và cách cài (KW3U: D8400/D8401, FX3U thật: adapter 485ADP-MB); (4) **tần số xung, tăng/giảm tốc** (KW3U gộp D8348, FX3U thật tách D8348/D8349); (5) **tần số đếm tốc độ cao** (KW3U 20 kHz, FX3U thật C251 tới 50 kHz).', lenh: 'co-xung' },
  { ten: 'STL đóng từng bước', y: 'FX3U kết thúc khối STL bằng một `RET`. Xinje mỗi bước đóng bằng `STLE`.', lenh: 'stl' }
];

SOTAY.phanmem = [
  { viec: 'Ghi chú địa chỉ', fx: 'Device Comment', xj: 'Soft Component Annotation / Comment Editor (nhập, xuất CSV)' },
  { viec: 'Chia chương trình', fx: 'Nhiều program file trong Program Setting', xj: 'GROUP … GROUPE có tên, xem trong Project → Code → Ladder' },
  { viec: 'Đổi ladder ↔ dạng lệnh', fx: 'Ladder/List switch', xj: 'View → Show Instruction List/Ladder' },
  { viec: 'Tiếp điểm thường mở / đóng / cuộn dây', fx: 'F5 / F6 / F7', xj: 'F5 / F6 / F7' },
  { viec: 'Sườn lên / sườn xuống', fx: 'Shift+F7 / Shift+F8', xj: '**Shift+F5 / Shift+F6**' },
  { viec: 'SET / RST', fx: 'Gõ lệnh', xj: '**Shift+F7 / Shift+F8**' },
  { viec: 'Cài phát xung', fx: 'Parameter → Positioning', xj: 'PLC Config → Pulse' },
  { viec: 'Nạp chương trình', fx: 'Online → Write to PLC', xj: 'PLC Operation → Download User Program' },
  { viec: 'Xem giá trị khi chạy', fx: 'Watch window / Monitor', xj: 'Free Monitor' }
];
