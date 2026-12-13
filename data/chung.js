/* Dữ liệu chung: nhóm lệnh, thiết bị, danh sách bài học (đợt 2).
 * Viết văn bản có thể dùng **đậm** và `mã lệnh`. */
window.SOTAY = { lenh: [], diachi: [], co: [], bay: [], phanmem: [] };

SOTAY.nhom = [
  { id: 'co-ban', ten: 'Tiếp điểm, cuộn dây, sườn' },
  { id: 'timer', ten: 'Timer & Counter' },
  { id: 'so-sanh', ten: 'So sánh' },
  { id: 'du-lieu', ten: 'Dữ liệu & bộ nhớ' },
  { id: 'tinh', ten: 'Tính toán' },
  { id: 'luong', ten: 'Cấu trúc chương trình' },
  { id: 'xung', ten: 'Phát xung servo / step' },
  { id: 'truyen', ten: 'Truyền thông & analog' },
  { id: 'khac', ten: 'Đặc biệt' }
];

SOTAY.thietbi = [
  {
    id: 'vao', icon: '🔘', ten: 'Nút nhấn & cảm biến', gom: 'Nút nhấn, công tắc, cảm biến tiệm cận, quang, cảm biến analog',
    tu: 'nut nhan cong tac cam bien tiem can quang ngo vao input',
    la_gi: 'Những thứ **báo tín hiệu vào PLC**: nút nhấn, công tắc hành trình, cảm biến tiệm cận, cảm biến quang. Mỗi cái nối vào một chân ngõ vào X. Trong chương trình, chân X đó dùng như một **tiếp điểm**: có tín hiệu thì tiếp điểm thường mở đóng lại.',
    noi: [
      '**Xinje XD3-16T-E:** ngõ vào kiểu NPN. Nút nhấn nối giữa chân X và COM. Cảm biến NPN 3 dây: dây nâu +24V, dây xanh 0V, dây đen vào chân X.',
      '**FX3U (nguồn AC):** chân **S/S** quyết định kiểu ngõ vào. Nối S/S với 24V thì nhận cảm biến NPN (sink), nối S/S với 0V thì nhận cảm biến PNP (source).',
      'Nguồn 24V có sẵn trên PLC chỉ đủ cho vài cảm biến (XD3: tối đa 200 mA). Nhiều cảm biến thì dùng bộ nguồn 24V riêng, nối chung 0V.',
      'Cảm biến **analog** (nhiệt độ, áp suất 4–20 mA hoặc 0–10 V) không vào chân X, mà vào **module analog**.'
    ],
    luu_y: [
      'Nút **dừng khẩn** và **rơ-le nhiệt** nên dùng tiếp điểm **thường đóng** ngoài thực tế. Trong chương trình khi đó dùng `LD X…` (bình thường X đang ON), đứt dây là máy tự dừng.',
      'Nút nhấn bị dội (rung tiếp điểm) có thể đếm sai. Dùng tiếp điểm sườn `LDP` hoặc timer lọc vài chục ms.'
    ],
    thu_tu: ['ld-out', 'and-or', 'suon', 'set-rst', 'alt', 'tmr', 'cnt', 'analog', 'pid']
  },
  {
    id: 'ra', icon: '⚡', ten: 'Relay, contactor & xi lanh', gom: 'Đèn, còi, rơ-le trung gian, contactor động cơ, van điện từ xi lanh',
    tu: 'relay role contactor khoi dong tu van dien tu xi lanh xylanh den coi ngo ra output',
    la_gi: 'Những thứ **PLC điều khiển bật/tắt** qua chân ngõ ra Y: đèn, còi, rơ-le trung gian, contactor động cơ, **van điện từ của xi lanh**. Lệnh dùng là cuộn dây `OUT`, `SET`, `RST`. Xi lanh còn cần thêm cảm biến hành trình và timer để báo lỗi kẹt.',
    noi: [
      '**XD3-16T-E (ngõ ra transistor NPN):** mỗi chân chịu **0,3 A**, chỉ dùng điện **DC 5–30 V**. Dùng trực tiếp cho van 24VDC nhỏ, đèn báo 24VDC, cuộn rơ-le trung gian 24VDC.',
      '**FX3U loại MR (ngõ ra rơ-le):** mỗi chân chịu khoảng 2 A, dùng được cả AC 220 V lẫn DC.',
      '**Contactor cuộn 220VAC** với PLC transistor: phải qua **rơ-le trung gian 24VDC**, không nối thẳng.',
      'Tải cảm (cuộn rơ-le, van điện từ) điện DC nên có **diode dập** song song với cuộn dây.'
    ],
    luu_y: [
      'Mỗi chân Y chỉ được `OUT` ở **một chỗ** trong chương trình (tránh lỗi trùng cuộn dây).',
      'Xi lanh hai cảm biến (về / tới): bật van rồi chờ cảm biến "tới". Quá vài giây chưa tới thì báo lỗi kẹt.'
    ],
    thu_tu: ['ld-out', 'set-rst', 'and-or', 'tmr', 'nhay', 'buoc-d', 'mps', 'mc']
  },
  {
    id: 'servo', icon: '⚙️', ten: 'Servo & động cơ bước', gom: 'Phát xung điều khiển vị trí, tốc độ, về gốc',
    tu: 'servo step dong co buoc phat xung dinh vi vi tri ve goc jog pulse',
    la_gi: 'Driver servo hoặc driver động cơ bước nhận **xung** từ PLC: mỗi xung là một bước nhỏ, **số xung = quãng đường**, **tần số xung = tốc độ**. Thêm một chân **chiều** để chọn quay thuận hay nghịch.',
    noi: [
      'Phải dùng PLC **ngõ ra transistor** (XD3-16**T**, FX3U-xx**MT**). Loại rơ-le không phát xung được.',
      'Chân phát xung tốc độ cao: **Y0, Y1** (tùy model). Chân chiều: Xinje cài trong *PLC Config → Pulse*; FX3U ghi thẳng trong lệnh.',
      'Ngõ vào xung của driver thường là 5 V. Nếu driver chỉ nhận 5 V mà PLC xuất 24 V thì cần điện trở hạn dòng (xem manual driver).',
      'Cảm biến gốc nối vào một chân X bình thường.'
    ],
    luu_y: [
      'Xinje: lệnh định vị chạy theo **sườn lên**, ra lệnh xong là chạy tới đích. FX3U: phải **giữ** điều kiện ON suốt lúc chạy.',
      'Trước khi ra lệnh mới, chờ cờ "đang chạy" (Xinje SM1000, FX3U M8340) tắt.'
    ],
    thu_tu: ['plsv', 'drva', 'drvi', 'zrn', 'stop', 'co-xung', 'ss32', 'buoc-d']
  },
  {
    id: 'bientan', icon: '🌀', ten: 'Biến tần', gom: 'Chạy/dừng, đặt tần số qua RS485 Modbus hoặc qua chân điều khiển',
    tu: 'bien tan inverter vfd modbus rs485 tan so motor',
    la_gi: 'Biến tần điều khiển tốc độ động cơ AC. PLC ra lệnh cho biến tần theo **hai cách**: (1) qua **chân điều khiển**: ngõ ra Y bật chân FWD/REV, tần số bằng tín hiệu analog 0–10 V; (2) qua **RS485 Modbus RTU**: ghi lệnh chạy và tần số vào thanh ghi của biến tần.',
    noi: [
      '**RS485:** nối A–A, B–B, dây xoắn đôi có chống nhiễu. Xinje XD3 có sẵn COM2 RS485 (chân A, B). FX3U cần thêm board/adapter RS485 (ví dụ FX3U-485-BD, FX3U-485ADP-MB).',
      'Trên biến tần phải cài: chế độ điều khiển qua truyền thông, số trạm, tốc độ baud, khung dữ liệu, **giống với PLC**.',
      'Địa chỉ thanh ghi (ví dụ H2000 lệnh chạy, H2001 tần số) **khác nhau theo hãng biến tần**: tra trong manual biến tần.'
    ],
    luu_y: [
      'Xinje tự xếp hàng các lệnh Modbus. Kết quả COM2 xem ở **SD160** (0 = tốt).',
      'Cách dùng chân điều khiển đơn giản hơn, không cần cài truyền thông: hợp với máy chỉ cần vài tốc độ cố định.'
    ],
    thu_tu: ['modbus-ghi', 'modbus-doc', 'ld-out', 'set-rst', 'analog']
  },
  {
    id: 'encoder', icon: '🎯', ten: 'Encoder', gom: 'Đếm xung tốc độ cao, đo chiều dài, vị trí',
    tu: 'encoder dem toc do cao hsc xung ab do chieu dai',
    la_gi: 'Encoder gắn trên trục, quay một vòng phát ra số xung cố định (ví dụ 1000 xung/vòng). Encoder 2 pha **A/B** cho biết cả **chiều quay**. Xung đến rất nhanh, nên phải dùng **bộ đếm tốc độ cao**, counter thường không đếm kịp.',
    noi: [
      'Nối pha A, B vào **đúng các chân đếm tốc độ cao** của model (xem bảng HSC trong manual). FX3U: bộ đếm 2 pha C251 dùng X0, X1.',
      'Encoder ngõ ra NPN (open collector) hợp với ngõ vào NPN của PLC. Encoder line driver (5 V vi sai) cần bộ chuyển đổi.',
      'Dùng cáp có chống nhiễu, đi riêng với dây động lực.'
    ],
    luu_y: ['Lệnh đếm tốc độ cao phải được kích **liên tục** (`LD SM0` / `LD M8000`) thì mới đếm.'],
    thu_tu: ['hsc', 'ss32', 'mov', 'mul-div']
  },
  {
    id: 'hmi', icon: '🖥️', ten: 'Màn hình HMI', gom: 'Nút ảo, hiển thị số, nhập thông số, giữ khi mất điện',
    tu: 'hmi man hinh touch cam ung kinco xinje ts2 nut ao thong so',
    la_gi: 'HMI đọc và ghi **trực tiếp vào bộ nhớ PLC** theo địa chỉ: nút ảo ghi vào M, ô hiển thị đọc D, ô nhập số ghi vào D/HD. PLC không cần lệnh đặc biệt nào, chỉ cần dùng đúng địa chỉ.',
    noi: [
      'Xinje TS2 ↔ XD3: cáp XVP qua COM1 (RS232), hoặc RS485 qua COM2 (A/B).',
      'FX3U: thường nối qua cổng lập trình (RS422) hoặc board truyền thông.',
      'Trong phần mềm HMI chọn đúng **driver** của PLC (Xinje XD, Mitsubishi FX3U…).'
    ],
    luu_y: [
      'Thông số nhập từ HMI phải còn khi tắt nguồn: Xinje ghi vào **HD**, FX3U ghi vào vùng D giữ (D200 trở lên).',
      'Nút ảo trên HMI nên là kiểu "nhấn giữ" (momentary) hoặc PLC tự RST sau khi xử lý, tránh kẹt ON khi mất kết nối.'
    ],
    thu_tu: ['giu-mat-dien', 'mov', 'set-rst', 'td', 'ghep-bit']
  }
];

SOTAY.baihoc = [
  { ten: 'PLC làm việc thế nào: vòng quét', y: 'Đọc ngõ vào → chạy chương trình từ trên xuống → xuất ngõ ra → lặp lại.' },
  { ten: 'Ngõ vào, ngõ ra, đánh số bát phân', y: 'X/Y đếm X0…X7 rồi X10. Đấu nút nhấn và đèn vào PLC.' },
  { ten: 'Đọc một dòng ladder', y: 'Tiếp điểm thường mở, thường đóng, cuộn dây.', lenh: ['ld-out'] },
  { ten: 'Mạch tự giữ và SET/RST', y: 'Băng tải: nhấn Start chạy, nhấn Stop dừng.', lenh: ['and-or', 'set-rst'] },
  { ten: 'Sườn lên, sườn xuống', y: 'Vì sao nhấn nút một lần mà số tăng hàng trăm.', lenh: ['suon', 'pls', 'alt'] },
  { ten: 'Bit và word, M và D, hằng K/H', y: 'Ô nhớ ON/OFF và ô nhớ chứa số.', lenh: ['mov', 'ghep-bit'] },
  { ten: 'Timer', y: 'Băng tải chạy trễ 2 giây sau khi nhấn Start.', lenh: ['tmr', 'tmr-a', 'td'] },
  { ten: 'Counter', y: 'Đủ 12 sản phẩm thì dừng, báo thay thùng.', lenh: ['cnt', 'cnt-32'] },
  { ten: 'So sánh và tính toán, 16 bit và 32 bit', y: 'Cài số sản phẩm mỗi thùng từ HMI.', lenh: ['ss16', 'ss32', 'add-sub', 'mul-div'] },
  { ten: 'Giữ khi mất điện', y: 'Tắt nguồn vẫn còn số đã đếm.', lenh: ['giu-mat-dien'] },
  { ten: 'Chia vùng chương trình, chương trình con', y: 'Sắp xếp chương trình dài cho dễ đọc.', lenh: ['group', 'call'] },
  { ten: 'Chu trình theo bước', y: 'Xi lanh đẩy thùng ra theo từng bước.', lenh: ['buoc-d', 'stl'] },
  { ten: 'Phát xung điều khiển servo/step', y: 'Đưa trục tới đúng vị trí.', lenh: ['plsv', 'drva', 'zrn'] },
  { ten: 'Giao tiếp HMI và Modbus', y: 'Đọc/ghi biến tần qua RS485.', lenh: ['modbus-ghi', 'modbus-doc'] }
];
