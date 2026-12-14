/* Nhóm: phát xung, truyền thông, analog, đặc biệt */
SOTAY.lenh.push(
{
  id: 'plsv', nhom: 'xung', muc: 'hay-dung', nhan: 'khac',
  ten: 'Phát xung theo tốc độ — JOG (PLSV ↔ PLSF)',
  tom: 'Phát xung liên tục với tần số cho trước, **còn điều kiện là còn chạy**, tắt điều kiện là dừng. Dùng cho nút JOG chạy tay. Tần số **âm** là quay ngược.',
  fx: { lenh: 'DPLSV D0 Y0 Y4', cu: 'DPLSV (tần số) (chân xung) (chân chiều)', ts: [['D0', 'Tần số (Hz), âm = quay ngược'], ['Y0', 'Chân phát xung'], ['Y4', 'Chân chiều, **ghi trong lệnh**']] },
  xj: { lenh: 'PLSF D0 K1 Y0', cu: 'PLSF (tần số 32 bit) (bộ tham số 1–4) (chân xung)', ts: [['D0', 'Tần số (Hz) 32 bit, âm = quay ngược'], ['K1', 'Bộ tham số xung số 1 (cài trong PLC Config → Pulse)'], ['Y0', 'Chân phát xung']], ghi: 'Chân chiều **không có trong lệnh**: cài trong *PLC Config → Pulse → Pulse direction terminal*.' },
  khac: ['Xinje bỏ chân chiều ra khỏi lệnh, cài trong phần cấu hình. Quên cài thì động cơ chỉ quay một chiều.', 'PLSF của Xinje là lệnh 32 bit sẵn, không cần chữ D.'],
  vidu: {
    tieu: 'Ví dụ: hai nút JOG thuận/nghịch',
    ladder: {
      fx: [{ s: [{ k: 'no', a: 'X2', n: 'JOG +' }, { k: 'nc', a: 'X3' }], o: [{ k: 'box', t: 'DPLSV D0 Y0 Y4' }] }, { s: [{ k: 'no', a: 'X3', n: 'JOG −' }, { k: 'nc', a: 'X2' }], o: [{ k: 'box', t: 'DPLSV D10 Y0 Y4' }] }],
      xj: [{ s: [{ k: 'no', a: 'X2', n: 'JOG +' }, { k: 'nc', a: 'X3' }], o: [{ k: 'box', t: 'PLSF D0 K1 Y0' }] }, { s: [{ k: 'no', a: 'X3', n: 'JOG −' }, { k: 'nc', a: 'X2' }], o: [{ k: 'box', t: 'PLSF D10 K1 Y0' }] }]
    },
    il: { fx: 'LD    X2\nANI   X3\nDPLSV D0 Y0 Y4    ; D0 = +2000 Hz\nLD    X3\nANI   X2\nDPLSV D10 Y0 Y4   ; D10 = −2000 Hz', xj: 'LD    X2\nANI   X3\nPLSF  D0 K1 Y0    ; D0 = +2000 Hz\nLD    X3\nANI   X2\nPLSF  D10 K1 Y0   ; D10 = −2000 Hz' },
    sim: false, ghi: 'Hai nút khóa chéo nhau (`ANI`) để không ra hai lệnh xung cùng lúc cho Y0. D10 = 0 − D0 tính bằng `DSUB K0 D0 D10`.'
  },
  loi: ['Dùng PLC ngõ ra rơ-le: không phát xung được.', 'Hai lệnh xung cùng điều khiển Y0 mà không khóa chéo.'],
  lq: ['drva', 'drvi', 'stop', 'co-xung'], tu: ['jog', 'phat xung', 'toc do', 'chay tay', 'servo', 'step'], ma: ['PLSV', 'DPLSV', 'PLSF']
},
{
  id: 'drva', nhom: 'xung', muc: 'hay-dung', nhan: 'bay',
  ten: 'Chạy tới vị trí tuyệt đối (DRVA)',
  tom: 'Đưa trục tới **một vị trí** tính từ gốc (ví dụ tới 400 xung). Đang ở 300 thì chạy thêm 100, đang ở 500 thì chạy lùi 100.',
  fx: { lenh: 'DDRVA K400 D10 Y0 Y4', cu: 'DDRVA (vị trí) (tần số) (chân xung) (chân chiều)', ts: [['K400', 'Vị trí đích (xung)'], ['D10', 'Tần số (Hz)'], ['Y0 / Y4', 'Chân xung / chân chiều']], ghi: 'Phải **giữ điều kiện ON** suốt lúc chạy. Tắt giữa chừng là trục giảm tốc và dừng. Thời gian tăng tốc cài ở **D8348**, giảm tốc ở **D8349** (trục Y0, đơn vị ms). PLC nhái KW3U/KK3U gộp chung một ô D8348.' },
  xj: { lenh: 'DRVA K400 D10 K100 Y0 Y4', cu: 'DRVA (vị trí) (tần số) (tăng/giảm tốc ms) (chân xung) (chân chiều)', ts: [['K400', 'Vị trí đích (xung, 32 bit)'], ['D10', 'Tần số (Hz)'], ['K100', 'Thời gian tăng/giảm tốc 100 ms'], ['Y0 / Y4', 'Chân xung / chân chiều']], ghi: 'Chạy theo **sườn**: kích một lần là chạy tới đích, tắt điều kiện cũng không dừng (manual Xinje 1-2-5). Lệnh vốn 32 bit, không có chữ D.' },
  khac: ['**FX3U: giữ ON suốt lúc chạy.** Vì vậy chương trình FX3U hay có `LD M7 / OR M8340` để tự giữ.', '**Xinje: chỉ cần một cái hích.** Bỏ phần tự giữ, thay bằng `ANI SM1000` (chỉ ra lệnh khi trục đứng yên). Muốn dừng giữa chừng dùng `STOP Y0`.', 'Xinje thêm tham số thời gian tăng/giảm tốc ngay trong lệnh.'],
  vidu: {
    tieu: 'Ví dụ: nhấn nút đưa trục tới 400',
    ladder: {
      fx: [{ s: [{ k: 'par', b: [[{ k: 'no', a: 'X7', n: 'Đi tới 400' }], [{ k: 'no', a: 'M8340', n: 'Đang chạy' }]] }], o: [{ k: 'box', t: 'DDRVA K400 D10 Y0 Y4' }] }],
      xj: [{ s: [{ k: 'no', a: 'X7', n: 'Đi tới 400' }, { k: 'nc', a: 'SM1000', n: 'Đang chạy' }], o: [{ k: 'box', t: 'DRVA K400 D10 K100 Y0 Y4' }] }]
    },
    il: { fx: 'LD    X7          ; nút đi tới 400\nOR    M8340       ; tự giữ khi đang chạy\nDDRVA K400 D10 Y0 Y4', xj: 'LD    X7          ; nút đi tới 400\nANI   SM1000      ; trục đang đứng yên\nDRVA  K400 D10 K100 Y0 Y4' },
    sim: false
  },
  tq: ['Phát xung ở Y0–Y3. **Y0, Y1 tối đa 200 kHz**, Y2, Y3 tối đa 50 kHz.', 'Thời gian tăng/giảm tốc **gộp chung một ô D8348** (FX3U thật tách D8348 tăng, D8349 giảm).'],
  loi: ['Viết kiểu FX3U (tự giữ) trên Xinje: lệnh bị kích lại liên tục, lệnh sau chen lệnh trước.', 'Ra lệnh mới khi trục còn đang chạy. Luôn kiểm tra cờ đang chạy.', 'Chưa về gốc mà đã chạy tuyệt đối: vị trí 0 là chỗ PLC bật nguồn, không phải gốc máy.'],
  lq: ['drvi', 'zrn', 'stop', 'co-xung', 'ss32'], tu: ['dinh vi', 'vi tri tuyet doi', 'chay toi', 'positioning', 'servo'], ma: ['DRVA', 'DDRVA']
},
{
  id: 'drvi', nhom: 'xung', muc: 'hay-dung', nhan: 'khac',
  ten: 'Chạy thêm một đoạn — tương đối (DRVI)',
  tom: 'Chạy **thêm** một số xung tính từ chỗ đang đứng. Ví dụ mỗi lần nhấn thì đẩy phôi thêm 1000 xung.',
  fx: { lenh: 'DDRVI K1000 D10 Y0 Y4', cu: 'DDRVI (số xung) (tần số) (chân xung) (chân chiều)', ts: [['K1000', 'Số xung (âm = chạy lùi)'], ['D10', 'Tần số (Hz)']], ghi: 'Giữ điều kiện ON suốt lúc chạy.' },
  xj: { lenh: 'DRVI K1000 D10 K100 Y0 Y4', cu: 'DRVI (số xung) (tần số) (tăng/giảm tốc ms) (chân xung) (chân chiều)', ts: [['K1000', 'Số xung (âm = chạy lùi)'], ['D10', 'Tần số (Hz)'], ['K100', 'Tăng/giảm tốc 100 ms']], ghi: 'Chạy theo sườn, giống DRVA.' },
  khac: 'Khác nhau giống như DRVA: FX3U giữ ON, Xinje kích một lần và có thêm tham số tăng/giảm tốc.',
  vidu: {
    tieu: 'Ví dụ: mỗi lần nhấn đẩy thêm 1000 xung',
    ladder: { fx: [{ s: [{ k: 'par', b: [[{ k: 'no', a: 'X0' }], [{ k: 'no', a: 'M8340' }]] }], o: [{ k: 'box', t: 'DDRVI K1000 D10 Y0 Y4' }] }], xj: [{ s: [{ k: 'p', a: 'X0' }, { k: 'nc', a: 'SM1000' }], o: [{ k: 'box', t: 'DRVI K1000 D10 K100 Y0 Y4' }] }] },
    il: { fx: 'LD    X0\nOR    M8340\nDDRVI K1000 D10 Y0 Y4', xj: 'LDP   X0\nANI   SM1000\nDRVI  K1000 D10 K100 Y0 Y4' },
    sim: false
  },
  lq: ['drva', 'stop'], tu: ['tuong doi', 'chay them', 'buoc', 'incremental'], ma: ['DRVI', 'DDRVI']
},
{
  id: 'zrn', nhom: 'xung', muc: 'hay-dung', nhan: 'khac',
  ten: 'Về gốc máy (ZRN)',
  tom: 'Chạy trục về phía cảm biến gốc, gặp cảm biến thì chạy chậm lại và dừng, rồi đặt vị trí = 0. Phải làm **trước khi** chạy vị trí tuyệt đối.',
  fx: { lenh: 'DZRN K5000 K500 X2 Y0', cu: 'DZRN (tốc độ về gốc) (tốc độ bò) (cảm biến gốc DOG) (chân xung)', ts: [['K5000', 'Tốc độ về gốc (Hz)'], ['K500', 'Tốc độ bò khi gần gốc'], ['X2', 'Cảm biến gốc'], ['Y0', 'Chân xung']] },
  xj: { lenh: 'ZRN K1 Y0', cu: 'ZRN (bộ tham số) (chân xung)', ts: [['K1', 'Bộ tham số về gốc số 1'], ['Y0', 'Chân xung']], ghi: 'Tốc độ, tốc độ bò, chân cảm biến gốc, chiều về gốc… **cài trong PLC Config → Pulse**, không ghi trong lệnh. Chạy theo sườn.' },
  khac: ['FX3U ghi mọi thứ trong lệnh. Xinje gom vào **bộ tham số** cài trong phần mềm.', 'Cách tự viết (dùng JOG chạy tới cảm biến rồi `DMOV K0 D8340` / `DMOV K0 HSD0`) dùng được ở cả hai hãng.'],
  vidu: {
    tieu: 'Ví dụ: nhấn nút về gốc',
    ladder: { fx: [{ s: [{ k: 'par', b: [[{ k: 'no', a: 'X4', n: 'Về gốc' }], [{ k: 'no', a: 'M8340' }]] }], o: [{ k: 'box', t: 'DZRN K5000 K500 X2 Y0' }] }], xj: [{ s: [{ k: 'p', a: 'X4', n: 'Về gốc' }, { k: 'nc', a: 'SM1000' }], o: [{ k: 'box', t: 'ZRN K1 Y0' }] }] },
    il: { fx: 'LD    X4\nOR    M8340\nDZRN  K5000 K500 X2 Y0', xj: 'LDP   X4\nANI   SM1000\nZRN   K1 Y0          ; tham số cài trong PLC Config' },
    sim: false
  },
  lq: ['drva', 'co-xung'], tu: ['ve goc', 'home', 'origin', 'zero return', 'tim goc'], ma: ['ZRN', 'DZRN', 'DSZR']
},
{
  id: 'stop', nhom: 'xung', muc: 'hay-dung', nhan: 'khac',
  ten: 'Dừng phát xung giữa chừng (STOP)',
  tom: 'Dừng trục đang chạy, ví dụ khi nhấn dừng khẩn hoặc chạm công tắc hành trình.',
  fx: { lenh: 'Tắt điều kiện lệnh', cu: 'Không cần lệnh riêng', ts: [['Tắt điều kiện', 'DRVA/DRVI/PLSV tắt điều kiện là trục giảm tốc dừng']] },
  xj: { lenh: 'STOP Y0 K0', cu: 'STOP (chân xung) (cách dừng)', ts: [['Y0', 'Chân xung cần dừng'], ['K0', 'Dừng từ từ có giảm tốc'], ['K1', 'Dừng gấp']], ghi: 'Manual Xinje 1-2-7. Lệnh `GOON` chạy tiếp đoạn đã dừng.' },
  khac: ['FX3U dừng bằng cách **tắt điều kiện** (vì lệnh phải giữ ON). Xinje lệnh chạy theo sườn nên **phải có lệnh STOP**.', 'Chương trình Xinje thiếu STOP thì nút dừng trên HMI không dừng được trục.'],
  vidu: {
    tieu: 'Ví dụ: nút dừng khẩn dừng gấp trục',
    ladder: { xj: [{ s: [{ k: 'nc', a: 'X10', n: 'Dừng khẩn (NC)' }], o: [{ k: 'box', t: 'STOP Y0 K1' }] }] },
    il: { xj: 'LDI  X10      ; dừng khẩn (tiếp điểm thường đóng bị nhấn → X10 OFF)\nSTOP Y0 K1    ; dừng gấp' },
    sim: false
  },
  lq: ['drva', 'plsv'], tu: ['dung', 'stop', 'dung khan', 'ngat xung'], ma: ['STOP', 'GOON']
},
{
  id: 'co-xung', nhom: 'xung', muc: 'hay-dung', nhan: 'bay',
  ten: 'Cờ đang chạy & vị trí trục (M8340 ↔ SM1000, D8340 ↔ HSD0)',
  tom: 'Biết trục **đang chạy hay đứng yên**, và **đang ở vị trí nào** (số xung tính từ gốc).',
  fx: { lenh: 'M8340 · D8340', cu: 'Trục Y0', ts: [['M8340', 'Y0 đang phát xung'], ['M8029', 'Lệnh vừa chạy xong (cờ chung)'], ['D8340', 'Vị trí hiện tại Y0 (32 bit)'], ['D8350', 'Vị trí hiện tại Y1'], ['D8348 / D8349', 'Thời gian tăng / giảm tốc Y0 (ms)'], ['M8349', 'ON = dừng xung Y0']] },
  xj: { lenh: 'SM1000 · HSD0', cu: 'Trục Y0', ts: [['SM1000', 'Y0 đang phát xung (Y1: SM1020)'], ['HSD0', 'Vị trí hiện tại Y0, 32 bit, giữ khi mất điện (Y1: HSD4)']] },
  khac: ['Đổi tên: **M8340 → SM1000**, **D8340 → HSD0**. Không theo quy tắc "bỏ 80" như các cờ khác.', 'So sánh vị trí phải dùng so sánh **32 bit** `DLD=` / `DAND=` (không phải `ANDD=`).'],
  vidu: {
    tieu: 'Ví dụ: tới đúng 400 và đã dừng thì mở van',
    ladder: { fx: [{ s: [{ k: 'cmp', op: '=', a: 'D8340', b: 'K400', t: 'D= D8340 K400' }, { k: 'nc', a: 'M8340' }], o: [{ k: 'set', a: 'Y5', n: 'Van' }] }], xj: [{ s: [{ k: 'cmp', op: '=', a: 'HSD0', b: 'K400', t: 'D= HSD0 K400' }, { k: 'nc', a: 'SM1000' }], o: [{ k: 'set', a: 'Y5', n: 'Van' }] }] },
    il: { fx: 'LDD= D8340 K400   ; vị trí = 400 (32 bit)\nANI  M8340        ; đã dừng\nSET  Y5', xj: 'DLD= HSD0 K400    ; vị trí = 400 (32 bit)\nANI  SM1000       ; đã dừng\nSET  Y5' },
    sim: false
  },
  lq: ['drva', 'ss32', 'zrn'], tu: ['dang chay', 'busy', 'vi tri hien tai', 'current position'], ma: ['M8340', 'D8340', 'SM1000', 'HSD0', 'M8029']
},
{
  id: 'hsc', nhom: 'khac', muc: 'hay-dung', nhan: 'khac',
  ten: 'Đếm tốc độ cao — encoder (C251 ↔ HSC)',
  tom: 'Đếm xung encoder hàng chục kHz. Encoder 2 pha A/B cho biết cả chiều quay: quay thuận thì cộng, quay ngược thì trừ.',
  fx: { lenh: 'OUT C251 K999999', cu: 'OUT C235–C255 K(số đặt)', ts: [['C251', 'Đếm 2 pha A/B, dùng chân X0, X1'], ['LD M8000', 'Kích liên tục'], ['DMOV C251 D0', 'Đọc số đếm']] },
  xj: { lenh: 'CNT_AB HSC0 K999999', cu: 'CNT_AB (HSCn) (số so sánh) · CNT (HSCn) … cho 1 pha', ts: [['HSC0', 'Bộ đếm tốc độ cao (chân vào theo bảng HSC của model)'], ['DMOV HSCD0 D0', 'Đọc số đếm (32 bit)'], ['RST HSC0', 'Xóa về 0']], ghi: 'Hệ số nhân 1/2/4 lần cài trong PLC Config.' },
  khac: ['FX3U đọc số đếm bằng chính tên `C251`. Xinje đọc bằng **`HSCD0`**.', 'Cả hai đều phải kích **liên tục** (`M8000` / `SM0`) thì mới đếm.'],
  vidu: {
    tieu: 'Ví dụ: đọc encoder và đổi ra mm',
    ladder: { fx: [{ s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'OUT C251 K999999' }, { k: 'box', t: 'DMOV C251 D0' }] }], xj: [{ s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'box', t: 'CNT_AB HSC0 K999999' }, { k: 'box', t: 'DMOV HSCD0 D0' }] }] },
    il: { fx: 'LD   M8000\nOUT  C251 K999999   ; đếm 2 pha X0, X1\nDMOV C251 D0        ; số đếm', xj: 'LD   SM0\nCNT_AB HSC0 K999999 ; đếm 2 pha\nDMOV HSCD0 D0       ; số đếm' },
    sim: false
  },
  tq: ['Đếm tốc độ cao tối đa **20 kHz**: C235–C238 đếm 1 pha (X0–X3), **C251 (X0, X1)** và **C253 (X2, X3)** đếm 2 pha.', '**M8198 ON** thì C251 đếm nhân 4 (C252: M8199). Đã dùng X0, X1 cho C251 thì không dùng được C235, C236 nữa.'],
  loi: ['Nối encoder vào chân thường (không phải chân HSC): đếm thiếu.', 'Kích lệnh đếm bằng sườn: bộ đếm không chạy.'],
  lq: ['cnt', 'ss32', 'mul-div'], tu: ['encoder', 'dem nhanh', 'hsc', 'toc do cao', 'do chieu dai'], ma: ['C251', 'HSC', 'CNT_AB', 'HSCD']
},
{
  id: 'modbus-doc', nhom: 'truyen', muc: 'hay-dung', nhan: 'khac',
  ten: 'Đọc thanh ghi qua Modbus RTU (ADPRW ↔ REGR)',
  tom: 'PLC hỏi thiết bị khác (biến tần, đồng hồ…) qua dây RS485 và lấy giá trị về, ví dụ đọc tần số đang chạy, dòng điện.',
  fx: { lenh: 'ADPRW H1 H3 H2103 K2 D20', cu: 'ADPRW (trạm) (mã hàm) (địa chỉ) (số ô) (nơi lưu)', ts: [['H1', 'Số trạm biến tần'], ['H3', 'Mã hàm 03: đọc thanh ghi'], ['H2103', 'Địa chỉ thanh ghi (tra manual biến tần)'], ['K2', 'Đọc 2 ô'], ['D20', 'Lưu vào D20, D21']], ghi: 'Cần adapter **FX3U-485ADP-MB** (hoặc 232ADP-MB) và FX3U đời 2.40 trở lên. **Card FX3U-485-BD không chạy Modbus** (manual FX Data Communication tr.52). Cài Modbus trong tham số truyền thông.' },
  xj: { lenh: 'REGR K1 H2103 K2 D20 K2', cu: 'REGR (trạm) (địa chỉ) (số ô) (nơi lưu) (cổng)', ts: [['K1', 'Số trạm biến tần'], ['H2103', 'Địa chỉ thanh ghi'], ['K2', 'Đọc 2 ô'], ['D20', 'Lưu vào D20, D21'], ['K2 (cuối)', 'Cổng COM2 (RS485). K1 = COM1']], ghi: 'XD3 có sẵn RS485 ở COM2. Cài cổng COM2 là Modbus RTU master, rồi tắt/bật nguồn PLC. Kết quả xem **SD160** (0 = tốt).' },
  khac: ['Xinje có lệnh riêng cho từng việc (REGR đọc, REGW ghi 1 ô, MRGW ghi nhiều ô) và **tự xếp hàng** các lệnh.', 'FX3U dùng một lệnh ADPRW cho mọi việc, khác nhau ở mã hàm.'],
  vidu: {
    tieu: 'Ví dụ: mỗi giây đọc tần số biến tần một lần',
    ladder: { fx: [{ s: [{ k: 'no', a: 'M8013', n: 'Nhịp 1 s' }], o: [{ k: 'box', t: 'ADPRW H1 H3 H2103 K1 D20' }] }], xj: [{ s: [{ k: 'p', a: 'SM13', n: 'Nhịp 1 s' }], o: [{ k: 'box', t: 'REGR K1 H2103 K1 D20 K2' }] }] },
    il: { fx: 'LD    M8013\nADPRW H1 H3 H2103 K1 D20   ; đọc tần số vào D20', xj: 'LDP   SM13\nREGR  K1 H2103 K1 D20 K2   ; đọc tần số vào D20 (COM2)' },
    sim: false, ghi: 'Địa chỉ H2103 chỉ là ví dụ. Mỗi hãng biến tần dùng địa chỉ khác, tra trong manual biến tần.'
  },
  tq: ['Có sẵn **2 cổng RS485**, dùng ADPRW **không cần adapter** FX3U-485ADP-MB.', 'Cài cổng 1 bằng **D8400** (khung truyền, baud) và **D8401** (bit 0 = 1: Modbus RTU; bit 4 = 0: làm master). Cổng 2 dùng D8420/D8421.', 'Khi làm master, **M8410** chọn cổng gửi. Manual in nhầm cả hai dòng là "485-2"; nhiều khả năng OFF = cổng 1, ON = cổng 2, nên thử trên máy trước. Gạt PLC sang STOP thì cổng tự quay về giao thức nạp chương trình.', 'Cờ báo: M8401 đang truyền, M8402 lỗi, M8409 quá thời gian chờ (cổng 2: M8421, M8422, M8429).'],
  loi: ['Tốc độ baud, số trạm, khung dữ liệu trên PLC và biến tần không giống nhau: SD160 báo timeout (101).', 'Đảo dây A/B: không liên lạc được.', 'Quên tắt/bật nguồn PLC sau khi cài cổng COM.'],
  lq: ['modbus-ghi', 'bit-trong-word'], tu: ['modbus', 'rs485', 'bien tan', 'doc', 'truyen thong', 'inverter'], ma: ['ADPRW', 'REGR']
},
{
  id: 'modbus-ghi', nhom: 'truyen', muc: 'hay-dung', nhan: 'khac',
  ten: 'Ghi thanh ghi qua Modbus RTU (ADPRW ↔ REGW, MRGW)',
  tom: 'PLC ra lệnh cho biến tần qua RS485: ghi lệnh chạy/dừng, ghi tần số cần chạy.',
  fx: { lenh: 'ADPRW H1 H6 H2001 K1 D10', cu: 'ADPRW (trạm) (mã hàm) (địa chỉ) (số ô) (dữ liệu)', ts: [['H6', 'Mã hàm 06: ghi 1 thanh ghi'], ['H10', 'Mã hàm 10H: ghi nhiều thanh ghi'], ['D10', 'Giá trị cần ghi']], ghi: 'Ý nghĩa ô "số ô" thay đổi theo từng mã hàm: kiểm tra bảng mã hàm trong manual FX3U-485ADP-MB trước khi dùng.' },
  xj: { lenh: 'REGW K1 H2001 D10 K2', cu: 'REGW (trạm) (địa chỉ) (giá trị) (cổng) · MRGW (trạm) (địa chỉ) (số ô) (nguồn) (cổng)', ts: [['REGW', 'Ghi 1 thanh ghi'], ['MRGW', 'Ghi nhiều thanh ghi liền nhau'], ['D10', 'Giá trị cần ghi'], ['K2', 'Cổng COM2']] },
  khac: 'Xinje dùng hai lệnh REGW/MRGW, FX3U dùng ADPRW với mã hàm 06 hoặc 10H.',
  vidu: {
    tieu: 'Ví dụ: nhấn Start ghi lệnh chạy và tần số',
    ladder: { fx: [{ s: [{ k: 'p', a: 'M10', n: 'Start' }], o: [{ k: 'box', t: 'ADPRW H1 H10 H2000 K2 D10' }] }], xj: [{ s: [{ k: 'p', a: 'M10', n: 'Start' }], o: [{ k: 'box', t: 'MRGW K1 H2000 K2 D10 K2' }] }] },
    il: { fx: 'LDP   M10\nADPRW H1 H10 H2000 K2 D10   ; D10 = lệnh chạy, D11 = tần số', xj: 'LDP   M10\nMRGW  K1 H2000 K2 D10 K2    ; D10 = lệnh chạy, D11 = tần số' },
    sim: false, ghi: 'H2000/H2001 chỉ là ví dụ. Giá trị lệnh chạy (ví dụ 1 = chạy thuận) cũng theo manual biến tần.'
  },
  tq: 'Cài cổng và chọn cổng giống phần đọc: D8400/D8401, M8410. Không cần adapter.',
  lq: ['modbus-doc'], tu: ['modbus', 'rs485', 'bien tan', 'ghi', 'chay bien tan', 'tan so'], ma: ['ADPRW', 'REGW', 'MRGW']
},
{
  id: 'analog', nhom: 'truyen', muc: 'hay-dung', nhan: 'khac',
  ten: 'Đọc/ghi analog (FROM/TO ↔ ID/QD)',
  tom: 'Cảm biến nhiệt độ, áp suất ra tín hiệu 4–20 mA hoặc 0–10 V. **Module analog** đổi tín hiệu đó thành số. PLC đọc số này về để xử lý.',
  fx: { lenh: 'FROM K0 K10 D0 K1', cu: 'FROM (số module) (ô bộ nhớ đệm) (đích) (số ô) · TO …', ts: [['K0', 'Module số 0 (gần PLC nhất)'], ['K10', 'Ô bộ nhớ đệm chứa giá trị kênh (tra manual module)'], ['U0\\G10', 'Cách ghi trực tiếp: `MOV U0\\G10 D0`']] },
  xj: { lenh: 'MOV ID10000 D0', cu: 'IDxxxxx (vào) · QDxxxxx (ra)', ts: [['ID10000', 'Kênh vào 1 của module mở rộng #1'], ['Y10000', '**Công tắc bật kênh 1** (Y10001 kênh 2…), phải ON'], ['X10000', 'Cờ báo lỗi kênh 1'], ['QD10000', 'Kênh ra 1'], ['ID10100', 'Module #2']], ghi: 'Xinje ánh xạ thẳng giá trị analog vào vùng ID/QD. **Phải bật công tắc kênh Y10000–Y10003** (module #1) thì kênh mới chạy, không bật là đọc ra 0. Dải đo, kiểu tín hiệu cài trong *Module Configuration* của XDPPro, ghi xuống rồi tắt/bật nguồn PLC.' },
  khac: ['FX3U phải đọc qua **bộ nhớ đệm** của module (FROM/TO hoặc U\\G). Xinje đọc thẳng như một thanh ghi `ID…`.', '**Xinje phải bật Y10000** (công tắc kênh) mới đọc được. FX3U không có bước này.', 'Địa chỉ ID/QD theo **vị trí module**: #1 là 10000, #2 là 10100…'],
  vidu: {
    tieu: 'Ví dụ: đổi giá trị analog sang nhiệt độ',
    ladder: { fx: [{ s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'FROM K0 K10 D0 K1' }, { k: 'box', t: 'MUL D0 K1000 D10' }] }], xj: [{ s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'coil', a: 'Y10000', n: 'Bật kênh 1' }, { k: 'box', t: 'MOV ID10000 D0' }, { k: 'box', t: 'MUL D0 K1000 D10' }] }] },
    il: { fx: 'LD   M8000\nFROM K0 K10 D0 K1   ; đọc kênh 1 (ô 10, xem manual module)\nMUL  D0 K1000 D10\nDDIV D10 K16000 D20 ; ra 0–1000 (0,0–100,0 °C)', xj: 'LD   SM0\nOUT  Y10000         ; BẬT kênh 1 (không bật là đọc ra 0)\nMOV  ID10000 D0     ; đọc kênh 1 module #1\nMUL  D0 K1000 D10\nDDIV D10 K16383 D20 ; ra 0–1000 (0,0–100,0 °C)' },
    sim: false, ghi: 'Giá trị lớn nhất (16000, 16383…) tùy module và cách cài, tra manual module.'
  },
  tq: ['Có **analog sẵn trên PLC**, không cần FROM/TO: đọc ngõ vào ở **D6030–D6035** (AD0–AD5), ghi ngõ ra vào **D7030, D7031** (DA0, DA1).', 'Giá trị **0–4000** ứng với 0–10 V. Đổi sang 0–20 mA hoặc NTC theo manual của máy.', 'Loại có màn hình liền (KW3U43/70) chỉ có 2 ngõ vào D6030–D6031.'],
  lq: ['mul-div', 'float', 'pid'], tu: ['analog', 'nhiet do', 'ap suat', '4-20ma', '0-10v', 'tuong tu'], ma: ['FROM', 'TO', 'ID', 'QD', 'U0\\G']
},
{
  id: 'trd', nhom: 'khac', muc: 'nang-cao', nhan: 'khac',
  ten: 'Đọc đồng hồ thời gian thực (TRD)',
  tom: 'Đọc ngày giờ của PLC vào 7 ô liền nhau: năm, tháng, ngày, giờ, phút, giây, thứ. Dùng để chạy theo giờ, ghi nhật ký.',
  fx: { lenh: 'TRD D0', cu: 'TRD (ô đầu)', ts: [['D0…D6', 'Năm, tháng, ngày, giờ, phút, giây, thứ'], ['Thứ', '0 = Chủ nhật … 6 = thứ Bảy']] },
  xj: { lenh: 'TRD D0', cu: 'TRD (ô đầu)', ts: [['D0…D6', 'Năm, tháng, ngày, giờ, phút, giây, thứ'], ['Thứ', '1 = thứ Hai … 7 = Chủ nhật'], ['SD13–SD19', 'Đọc thẳng từng ô cũng được']], ghi: 'Manual Xinje 4-10-1. Ghi giờ dùng `TWR`.' },
  khac: 'Thứ tự 7 ô giống nhau, nhưng **cách đánh số thứ khác**: FX3U 0 = Chủ nhật, Xinje 7 = Chủ nhật.',
  vidu: {
    tieu: 'Ví dụ: 6 giờ sáng thì bật đèn',
    ladder: { fx: [{ s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'TRD D0' }] }, { s: [{ k: 'cmp', op: '=', a: 'D3', b: 'K6' }], o: [{ k: 'coil', a: 'Y0' }] }], xj: [{ s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'box', t: 'TRD D0' }] }, { s: [{ k: 'cmp', op: '=', a: 'D3', b: 'K6' }], o: [{ k: 'coil', a: 'Y0' }] }] },
    il: { fx: 'LD   M8000\nTRD  D0\nLD=  D3 K6   ; D3 = giờ\nOUT  Y0', xj: 'LD   SM0\nTRD  D0\nLD=  D3 K6   ; D3 = giờ\nOUT  Y0' },
    sim: false
  },
  lq: [], tu: ['dong ho', 'gio', 'ngay', 'rtc', 'thoi gian thuc', 'lich'], ma: ['TRD', 'TWR']
},
{
  id: 'pid', nhom: 'khac', muc: 'nang-cao', nhan: 'khac',
  ten: 'Điều khiển PID (giữ nhiệt độ, áp suất ổn định)',
  tom: 'PID tự tính đầu ra (công suất gia nhiệt, tốc độ bơm) để giá trị đo **bám theo giá trị đặt**. Ví dụ giữ lò ở đúng 80 °C.',
  fx: { lenh: 'PID D0 D1 D100 D150', cu: 'PID (giá trị đặt SV) (giá trị đo PV) (vùng tham số) (đầu ra MV)', ts: [['D100', 'Vùng tham số chiếm **25 ô** (D100–D124): chu kỳ, Kp, Ti, Td… Dùng tự dò thông số kiểu limit cycle thì chiếm **29 ô** (D100–D128)'], ['D150', 'Đầu ra']] },
  xj: { lenh: 'PID D0 D10 HD0 D100', cu: 'PID (SV) (PV) (vùng tham số) (đầu ra MV)', ts: [['HD0', 'Vùng tham số (cài qua cửa sổ PID của XDPPro)'], ['D100', 'Đầu ra (có thể là chân ra)']], ghi: 'Mở cửa sổ PID trong XDPPro để nhập Kp, Ti, Td và chạy tự dò (auto-tune).' },
  khac: ['Cùng ý tưởng, nhưng **bố trí vùng tham số khác nhau** giữa hai hãng: không chép thẳng số liệu tham số.', 'Xinje có công cụ cài đặt và tự dò ngay trong phần mềm.'],
  vidu: {
    tieu: 'Ví dụ: giữ nhiệt độ lò',
    ladder: { fx: [{ s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'PID D0 D1 D100 D150' }] }], xj: [{ s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'box', t: 'PID D0 D10 HD0 D100' }] }] },
    il: { fx: 'LD   M8000\nPID  D0 D1 D100 D150   ; SV, PV, tham số, MV', xj: 'LD   SM0\nPID  D0 D10 HD0 D100   ; SV, PV, tham số, MV' },
    sim: false
  },
  lq: ['analog'], tu: ['pid', 'nhiet do', 'on dinh', 'dieu khien vong kin'], ma: ['PID']
},
{
  id: 'sftl', nhom: 'khac', muc: 'nang-cao', nhan: 'giong',
  ten: 'Dịch chuỗi bit — theo dõi sản phẩm trên băng tải (SFTL)',
  tom: 'Mỗi lần kích, cả dãy bit **dịch sang một ô**, bit mới vào đầu dãy. Dùng để "nhớ" sản phẩm lỗi đang nằm ở vị trí nào trên băng tải để loại bỏ đúng chỗ.',
  fx: { lenh: 'SFTL X0 M0 K16 K1', cu: 'SFTL (bit nguồn) (bit đầu dãy) (độ dài) (số bit dịch)', ts: [['X0', 'Bit đưa vào (có sản phẩm lỗi?)'], ['M0', 'Đầu dãy'], ['K16', 'Dãy 16 bit'], ['K1', 'Dịch 1 bit mỗi lần']] },
  xj: { lenh: 'SFTL X0 M0 K16 K1', cu: 'SFTL (bit nguồn) (bit đầu dãy) (độ dài) (số bit dịch)', ts: [['X0', 'Bit đưa vào'], ['M0', 'Đầu dãy'], ['K16', 'Dãy 16 bit'], ['K1', 'Dịch 1 bit mỗi lần']], ghi: 'Manual Xinje 4-7-4.' },
  khac: 'Giống nhau. Kích bằng **sườn** (mỗi nhịp băng tải dịch một lần).',
  vidu: {
    tieu: 'Ví dụ: lỗi phát hiện ở trạm 1, loại bỏ ở trạm 5',
    ladder: [{ s: [{ k: 'p', a: 'X3', n: 'Nhịp băng tải' }], o: [{ k: 'box', t: 'SFTL X0 M0 K16 K1' }] }, { s: [{ k: 'no', a: 'M4', n: 'Tới trạm 5' }], o: [{ k: 'coil', a: 'Y2', n: 'Thổi loại' }] }],
    il: { fx: 'LDP  X3\nSFTL X0 M0 K16 K1\nLD   M4\nOUT  Y2', xj: 'LDP  X3\nSFTL X0 M0 K16 K1\nLD   M4\nOUT  Y2' },
    sim: false
  },
  lq: ['suon'], tu: ['dich bit', 'shift', 'bang tai', 'theo doi san pham', 'loai bo'], ma: ['SFTL', 'SFTR']
}
);
