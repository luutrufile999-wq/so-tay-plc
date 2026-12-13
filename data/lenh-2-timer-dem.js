/* Nhóm: timer, counter */
SOTAY.lenh.push(
{
  id: 'tmr', nhom: 'timer', muc: 'co-ban', nhan: 'khac', tb: ['ra', 'vao', 'servo'],
  ten: 'Timer thường — trễ thời gian',
  tom: 'Đếm thời gian khi điều kiện còn ON. Đủ thời gian thì tiếp điểm của timer đóng lại. Điều kiện OFF thì timer **về 0**.',
  hieu: '**Thời gian = số lần × đơn vị.** Ví dụ đếm 50 lần, mỗi lần 100 ms, là 5 giây. Số lần có thể lấy từ thanh ghi D để HMI chỉnh được.',
  fx: {
    lenh: 'OUT T0 K50', cu: 'OUT Tn K(số lần)',
    ts: [['T0–T199', 'Đơn vị **100 ms** → K50 = 5 s'], ['T200–T245', 'Đơn vị **10 ms** → K50 = 0,5 s'], ['T246–T249', '1 ms, cộng dồn'], ['T250–T255', '100 ms, cộng dồn']],
    ghi: 'Trên FX3U **đơn vị thời gian nằm trong số timer**: chọn T0 hay T200 là đã chọn đơn vị.'
  },
  xj: {
    lenh: 'TMR T0 K50 K100', cu: 'TMR Tn K(số lần) K(đơn vị)',
    ts: [['Tn', 'Số timer, T0–T575 trên XD3'], ['K50 / D100', 'Số lần đếm (hằng hoặc thanh ghi)'], ['K100', 'Đơn vị **100 ms**'], ['K10', 'Đơn vị 10 ms'], ['K1', 'Đơn vị 1 ms']],
    ghi: 'Trên Xinje **đơn vị nằm trong lệnh**, timer số nào cũng chọn được đơn vị nào.'
  },
  khac: ['Câu dễ nhớ: **"đơn vị nằm trong lệnh, không nằm trong số timer"**.', '`OUT T0 K50` (FX3U) = `TMR T0 K50 K100` (Xinje). Gõ `OUT T0 K50` trong XDPPro sẽ báo lỗi.', 'Muốn đọc thời gian đang đếm: FX3U dùng `T0`, Xinje dùng **`TD0`** (xem lệnh "Đọc giá trị đang đếm").'],
  vidu: {
    tieu: 'Ví dụ: giữ nút 5 giây thì động cơ chạy',
    tinh: 'Giữ X0: timer đếm lên, đủ 5 s thì tiếp điểm T0 đóng, Y0 chạy. Thả X0 trước 5 s: timer về 0, đếm lại từ đầu.',
    ladder: [
      { s: [{ k: 'no', a: 'X0', n: 'Nút' }], o: [{ k: 'box', t: { fx: 'OUT T0 K50', xj: 'TMR T0 K50 K100' }, op: { op: 'tmr', a: 'T0', pre: 'K50', unit: 100 } }] },
      { s: [{ k: 'no', a: 'T0', n: 'Đủ 5 s' }], o: [{ k: 'coil', a: 'Y0', n: 'Động cơ' }] }
    ],
    il: { fx: 'LD   X0\nOUT  T0 K50       ; 50 × 100 ms = 5 s\nLD   T0\nOUT  Y0', xj: 'LD   X0\nTMR  T0 K50 K100  ; 50 × 100 ms = 5 s\nLD   T0\nOUT  Y0' },
    sim: true, vao: [{ a: 'X0', n: 'Nút' }], xem: ['T0', 'TD0', 'Y0']
  },
  loi: ['Xinje: quên đơn vị `K100` → báo lỗi cú pháp.', 'Một timer dùng ở **hai cuộn** khác nhau: timer bị xóa liên tục và không bao giờ đếm xong.', 'Đặt thời gian bằng D mà D = 0: timer xong ngay lập tức.'],
  lq: ['tmr-a', 'td', 'nhay', 'cnt'], tu: ['tre', 'hen gio', 'dinh thoi', 'cho', 'giay', 'delay', 'timer', 'tre 5 giay'], ma: ['OUT T', 'TMR']
},
{
  id: 'tmr-a', nhom: 'timer', muc: 'hay-dung', nhan: 'khac', tb: ['ra'],
  ten: 'Timer cộng dồn — giữ giá trị',
  tom: 'Giống timer thường, nhưng khi điều kiện OFF thì **giữ nguyên** thời gian đã đếm, lần sau đếm tiếp. Muốn về 0 phải `RST`. Dùng để tính **giờ chạy máy**.',
  fx: { lenh: 'OUT T250 K600', cu: 'OUT T246–T255 K(số lần)', ts: [['T246–T249', '1 ms, cộng dồn'], ['T250–T255', '100 ms, cộng dồn → K600 = 60 s'], ['RST T250', 'Xóa về 0']] },
  xj: { lenh: 'TMR_A HT0 K600 K100', cu: 'TMR_A Tn/HTn K(số lần) K(đơn vị)', ts: [['TMR_A', 'Timer cộng dồn'], ['HT0', 'Timer **giữ cả khi mất điện** (HT0–HT95 trên XD3)'], ['RST HT0', 'Xóa về 0']] },
  khac: ['FX3U chọn timer cộng dồn bằng **số timer** (T246–T255). Xinje dùng **lệnh khác**: `TMR_A`.', 'Muốn còn giá trị khi tắt nguồn: Xinje dùng timer **HT**.'],
  vidu: {
    tieu: 'Ví dụ: cộng dồn thời gian động cơ chạy',
    tinh: 'Bật/tắt X0 nhiều lần: thời gian cộng dồn lại. Đủ 6 s thì báo bảo dưỡng Y1. Nhấn X1 để xóa.',
    ladder: [
      { s: [{ k: 'no', a: 'X0', n: 'Động cơ chạy' }], o: [{ k: 'box', t: { fx: 'OUT T250 K60', xj: 'TMR_A HT0 K60 K100' }, op: { op: 'tmr', a: 'HT0', pre: 'K60', unit: 100, keep: true } }] },
      { s: [{ k: 'no', a: 'HT0', ta: { fx: 'T250', xj: 'HT0' }, n: 'Đủ giờ' }], o: [{ k: 'coil', a: 'Y1', n: 'Báo bảo dưỡng' }] },
      { s: [{ k: 'no', a: 'X1', n: 'Xóa' }], o: [{ k: 'rst', a: 'HT0', ta: { fx: 'T250', xj: 'HT0' } }] }
    ],
    il: { fx: 'LD   X0\nOUT  T250 K60         ; cộng dồn 6 s\nLD   T250\nOUT  Y1\nLD   X1\nRST  T250', xj: 'LD   X0\nTMR_A HT0 K60 K100    ; cộng dồn 6 s\nLD   HT0\nOUT  Y1\nLD   X1\nRST  HT0' },
    sim: true, vao: [{ a: 'X0', n: 'Động cơ', kieu: 'gat' }, { a: 'X1', n: 'Xóa' }], xem: ['HTD0', 'Y1']
  },
  loi: ['Quên `RST`: timer đầy rồi đứng yên, không đếm lại.'],
  lq: ['tmr', 'giu-mat-dien'], tu: ['cong don', 'gio chay', 'tich luy', 'retentive'], ma: ['TMR_A', 'T250']
},
{
  id: 'td', nhom: 'timer', muc: 'hay-dung', nhan: 'bay', tb: ['hmi'],
  ten: 'Đọc giá trị đang đếm của timer/counter',
  tom: 'Muốn hiện thời gian đang đếm hoặc số đang đếm lên HMI, hay đem so sánh. FX3U dùng thẳng `T0`, `C0`. Xinje phải dùng **`TD0`**, **`CD0`**.',
  fx: { lenh: 'MOV T0 D10', cu: 'Dùng Tn / Cn trong lệnh số', ts: [['T0', 'Trong lệnh số (MOV, CMP…) là giá trị đang đếm'], ['C0', 'Tương tự cho counter']] },
  xj: { lenh: 'MOV TD0 D10', cu: 'TDn (timer) · CDn (counter) · HTDn · HCDn', ts: [['T0', '**Chỉ là tiếp điểm** (ON/OFF)'], ['TD0', 'Giá trị đang đếm của T0'], ['CD0', 'Giá trị đang đếm của C0']] },
  khac: ['Trên Xinje, `MOV T0 D10` hay `LD> C0 K5` **báo lỗi**: T0, C0 chỉ là tiếp điểm.', 'Trên HMI Xinje, ô hiển thị thời gian đặt địa chỉ **TD0**, không phải T0.'],
  vidu: {
    tieu: 'Ví dụ: sau 3 giây đầu thì bật đèn vàng',
    tinh: 'Giữ X0: timer đếm tới 10 s. Khi đang đếm quá 3 s (giá trị > 30) thì Y1 sáng.',
    ladder: [
      { s: [{ k: 'no', a: 'X0' }], o: [{ k: 'box', t: { fx: 'OUT T0 K100', xj: 'TMR T0 K100 K100' }, op: { op: 'tmr', a: 'T0', pre: 'K100', unit: 100 } }] },
      { s: [{ k: 'cmp', op: '>', a: 'TD0', b: 'K30', t: { fx: 'T0 > K30', xj: 'TD0 > K30' } }], o: [{ k: 'coil', a: 'Y1', n: 'Đèn vàng' }] }
    ],
    il: { fx: 'LD   X0\nOUT  T0 K100\nLD>  T0 K30      ; T0 = giá trị đang đếm\nOUT  Y1', xj: 'LD   X0\nTMR  T0 K100 K100\nLD>  TD0 K30     ; TD0 = giá trị đang đếm\nOUT  Y1' },
    sim: true, vao: [{ a: 'X0', n: 'Nút' }], xem: ['TD0', 'Y1']
  },
  lq: ['tmr', 'cnt', 'ss16'], tu: ['gia tri hien tai', 'dang dem', 'hien thi', 'td', 'cd'], ma: ['TD', 'CD']
},
{
  id: 'cnt', nhom: 'timer', muc: 'co-ban', nhan: 'khac', tb: ['vao', 'ra', 'encoder'],
  ten: 'Counter đếm lên — đếm sản phẩm',
  tom: 'Mỗi lần điều kiện **vừa bật** (sườn lên) thì cộng 1. Đủ số đặt thì tiếp điểm counter đóng. Phải `RST` mới về 0.',
  fx: { lenh: 'OUT C0 K10', cu: 'OUT Cn K(số đặt)', ts: [['C0–C99', '16 bit, mất khi mất điện'], ['C100–C199', '16 bit, giữ khi mất điện'], ['RST C0', 'Xóa về 0']] },
  xj: { lenh: 'CNT C0 K10', cu: 'CNT Cn K(số đặt)', ts: [['C0–C575', '16 bit (XD3), mất khi mất điện'], ['HC0–HC95', 'Giữ khi mất điện'], ['RST C0', 'Xóa về 0']] },
  khac: ['Câu dễ nhớ: **"counter đổi OUT thành CNT"**.', 'Đếm theo **sườn lên** ở cả hai hãng: giữ cảm biến ON lâu vẫn chỉ đếm 1.', 'Giữ khi mất điện: FX3U chọn C100–C199, Xinje dùng **HC**.'],
  vidu: {
    tieu: 'Ví dụ: đủ 5 sản phẩm thì báo thay thùng',
    tinh: 'Mỗi lần cảm biến X0 thấy sản phẩm thì đếm 1. Đủ 5 thì đèn Y0 sáng. Nhấn X1 để xóa, đếm lại.',
    ladder: [
      { s: [{ k: 'no', a: 'X0', n: 'Cảm biến' }], o: [{ k: 'box', t: { fx: 'OUT C0 K5', xj: 'CNT C0 K5' }, op: { op: 'cnt', a: 'C0', pre: 'K5' } }] },
      { s: [{ k: 'no', a: 'C0', n: 'Đủ 5' }], o: [{ k: 'coil', a: 'Y0', n: 'Thay thùng' }] },
      { s: [{ k: 'no', a: 'X1', n: 'Xóa' }], o: [{ k: 'rst', a: 'C0' }] }
    ],
    il: { fx: 'LD   X0\nOUT  C0 K5      ; đếm tới 5\nLD   C0\nOUT  Y0\nLD   X1\nRST  C0', xj: 'LD   X0\nCNT  C0 K5      ; đếm tới 5\nLD   C0\nOUT  Y0\nLD   X1\nRST  C0' },
    sim: true, vao: [{ a: 'X0', n: 'Cảm biến' }, { a: 'X1', n: 'Xóa' }], xem: ['CD0', 'C0', 'Y0']
  },
  loi: ['Quên `RST`: đếm đủ rồi tiếp điểm ON mãi.', 'Counter thường không đếm kịp xung encoder (vài kHz): dùng bộ đếm tốc độ cao.', 'Muốn hiện số đang đếm trên HMI Xinje: dùng `CD0`.'],
  lq: ['cnt-32', 'td', 'hsc', 'tmr'], tu: ['dem', 'dem san pham', 'so luong', 'counter'], ma: ['OUT C', 'CNT']
},
{
  id: 'cnt-32', nhom: 'timer', muc: 'nang-cao', nhan: 'khac', tb: ['encoder'],
  ten: 'Counter 32 bit, đếm lên/xuống',
  tom: 'Đếm số lớn hơn 32 767, hoặc cần đếm xuống (trừ dần).',
  fx: { lenh: 'OUT C200 K100000', cu: 'OUT C200–C234 K(số đặt)', ts: [['C200–C234', 'Counter 32 bit lên/xuống'], ['M8200–M8234', 'Chiều đếm của C200–C234: **OFF = lên, ON = xuống**']] },
  xj: { lenh: 'DCNT C0 K100000', cu: 'CNT · CNT_D · DCNT · DCNT_D', ts: [['CNT / DCNT', 'Đếm lên 16 / 32 bit'], ['CNT_D / DCNT_D', 'Đếm xuống 16 / 32 bit']] },
  khac: ['FX3U chọn 32 bit bằng **số counter** (C200 trở lên) và đổi chiều bằng cờ M8200…. Xinje chọn bằng **tên lệnh**.'],
  vidu: {
    tieu: 'Ví dụ: đếm 100 000 sản phẩm',
    ladder: [{ s: [{ k: 'no', a: 'X0', n: 'Cảm biến' }], o: [{ k: 'box', t: { fx: 'OUT C200 K100000', xj: 'DCNT C0 K100000' } }] }],
    il: { fx: 'LD   X0\nOUT  C200 K100000   ; 32 bit (M8200 OFF = đếm lên)', xj: 'LD   X0\nDCNT C0 K100000     ; đếm lên 32 bit' },
    sim: false
  },
  lq: ['cnt', 'hsc'], tu: ['dem 32 bit', 'dem xuong', 'so lon'], ma: ['DCNT', 'CNT_D', 'C200']
},
{
  id: 'nhay', nhom: 'timer', muc: 'co-ban', nhan: 'khac', tb: ['ra'],
  ten: 'Đèn nháy & cờ xung nhịp (M8013 ↔ SM13)',
  tom: 'PLC có sẵn các cờ tự bật/tắt đều đặn: nhịp 100 ms, 1 giây, 1 phút. Nối tiếp với đèn hay còi là có nháy, không cần viết timer.',
  fx: { lenh: 'LD X0 · AND M8013 · OUT Y0', cu: 'M8011 / M8012 / M8013 / M8014', ts: [['M8011', 'Nhịp 10 ms'], ['M8012', 'Nhịp 100 ms'], ['M8013', 'Nhịp 1 s (0,5 s ON / 0,5 s OFF)'], ['M8014', 'Nhịp 1 phút']] },
  xj: { lenh: 'LD X0 · AND SM13 · OUT Y0', cu: 'SM11 / SM12 / SM13 / SM14', ts: [['SM11', 'Nhịp 10 ms'], ['SM12', 'Nhịp 100 ms'], ['SM13', 'Nhịp 1 s (0,5 s ON / 0,5 s OFF)'], ['SM14', 'Nhịp 1 phút']] },
  khac: 'Câu dễ nhớ: **"bỏ 80, thêm S"**: M8013 → SM13, M8000 → SM0, M8002 → SM2.',
  vidu: {
    tieu: 'Ví dụ: có lỗi thì đèn nháy',
    tinh: 'Bật X0 (có lỗi): đèn Y0 nháy mỗi giây một lần.',
    ladder: [{ s: [{ k: 'no', a: 'X0', n: 'Có lỗi' }, { k: 'no', a: 'SM13', ta: { fx: 'M8013', xj: 'SM13' }, n: 'Nhịp 1 s' }], o: [{ k: 'coil', a: 'Y0', n: 'Đèn' }] }],
    il: { fx: 'LD   X0\nAND  M8013   ; nhịp 1 s\nOUT  Y0', xj: 'LD   X0\nAND  SM13    ; nhịp 1 s\nOUT  Y0' },
    sim: true, vao: [{ a: 'X0', n: 'Có lỗi', kieu: 'gat' }], xem: ['Y0']
  },
  loi: ['Cần nháy với thời gian tùy ý (ví dụ sáng 2 s, tắt 1 s): dùng hai timer nối vòng.'],
  lq: ['tmr', 'co-he-thong'], tu: ['nhay', 'chop', 'nhap nhay', 'xung nhip', 'blink', 'clock'], ma: ['M8013', 'SM13', 'M8012', 'SM12']
},
{
  id: 'co-he-thong', nhom: 'timer', muc: 'co-ban', nhan: 'khac', tb: [],
  ten: 'Cờ luôn ON & vòng quét đầu (M8000 ↔ SM0, M8002 ↔ SM2)',
  tom: '`SM0`/`M8000` luôn ON khi PLC chạy: dùng làm điều kiện "lúc nào cũng làm". `SM2`/`M8002` chỉ ON **vòng quét đầu tiên**: dùng để gán giá trị ban đầu.',
  fx: { lenh: 'LD M8000 · LD M8002', cu: 'M8000 / M8001 / M8002 / M8003', ts: [['M8000', 'Luôn ON khi RUN'], ['M8001', 'Luôn OFF'], ['M8002', 'ON vòng quét đầu'], ['M8003', 'OFF vòng quét đầu']] },
  xj: { lenh: 'LD SM0 · LD SM2', cu: 'SM0 / SM1 / SM2 / SM3', ts: [['SM0', 'Luôn ON khi RUN'], ['SM1', 'Luôn OFF'], ['SM2', 'ON vòng quét đầu'], ['SM3', 'OFF vòng quét đầu']] },
  khac: 'Câu dễ nhớ: **"bỏ 80, thêm S"**. Bảng đầy đủ ở mục Đối chiếu → Cờ hệ thống.',
  vidu: {
    tieu: 'Ví dụ: gán giá trị ban đầu và tính liên tục',
    ladder: [
      { s: [{ k: 'no', a: 'SM2', ta: { fx: 'M8002', xj: 'SM2' }, n: 'Quét đầu' }], o: [{ k: 'box', t: 'MOV K100 D10', op: { op: 'mov', s: 'K100', d: 'D10' } }] },
      { s: [{ k: 'no', a: 'SM0', ta: { fx: 'M8000', xj: 'SM0' }, n: 'Luôn ON' }], o: [{ k: 'box', t: 'ADD D10 K5 D20', op: { op: 'add', a: 'D10', b: 'K5', d: 'D20' } }] }
    ],
    il: { fx: 'LD   M8002\nMOV  K100 D10     ; chỉ 1 lần lúc bật\nLD   M8000\nADD  D10 K5 D20   ; tính mỗi vòng quét', xj: 'LD   SM2\nMOV  K100 D10     ; chỉ 1 lần lúc bật\nLD   SM0\nADD  D10 K5 D20   ; tính mỗi vòng quét' },
    sim: true, vao: [], xem: ['D10', 'D20']
  },
  lq: ['nhay', 'mov'], tu: ['luon on', 'quet dau', 'khoi tao', 'gia tri ban dau', 'co he thong'], ma: ['M8000', 'M8002', 'SM0', 'SM2']
}
);
