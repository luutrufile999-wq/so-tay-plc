/* Trang "Theo thiết bị": mỗi trang là một tờ nhớ nhanh 5 khối.
 *  nho    : bảng nhớ nhanh {t, fx, xj} (khác theo hãng) hoặc {t, c} (chung)
 *  buoc   : 4 bước cho chạy, đúng thứ tự làm ngoài tủ điện
 *  mach   : mạch thử (cùng dạng "vidu" của lệnh, vẽ bằng ladder.js)
 *  chinh  : lệnh cốt lõi · them: lệnh xem thêm khi làm nâng cao
 *  dauday : hộp thu gọn "Đấu dây & bẫy hay quên"
 *  doloi  : hộp thu gọn "Không chạy? Dò lỗi": [{id, hoi, b:[bước 1, 2, 3…]}]
 *  tinh   : bộ tính gắn đầu trang ('xung' | 'hex' | 'analog')
 *  tq     : ghi chú cho PLC FX3U Trung Quốc (KW3U, KK3U)
 *  nguon  : tài liệu gốc đã đối chiếu (tên manual, trang trong file PDF)
 * Số liệu đã kiểm chứng ghi trong tai-lieu-goc/KIEN-THUC-DA-KIEM.md (không nằm trong app). */

SOTAY.thietbi = [
  {
    id: 'vao', icon: '🔘', ten: 'Nút nhấn & cảm biến', gom: 'Nút nhấn, công tắc hành trình, cảm biến tiệm cận, cảm biến quang',
    tu: 'nut nhan cong tac cam bien tiem can quang ngo vao input npn pnp s/s com',
    la_gi: 'Tín hiệu **bật/tắt** đi vào chân X. Trong chương trình, chân X dùng như một **tiếp điểm**.',
    nho: [
      { t: 'Kiểu ngõ vào', fx: 'Chọn bằng chân **S/S**: nối S/S với **24V** → nhận cảm biến **NPN**; nối S/S với **0V** → nhận **PNP**', xj: 'Theo model: tên **không có chữ P** là **NPN** (XD3-16T-E là NPN), có chữ P là PNP' },
      { t: 'Nguồn 24V có sẵn trên PLC', fx: '400 mA (FX3U-16M, -32M) · 600 mA (48 điểm trở lên)', xj: '200 mA (10–16 điểm) · 400 mA (24 điểm trở lên)' },
      { t: 'Cảm biến 3 dây NPN', c: 'Nâu = +24V · Xanh = 0V · Đen = vào chân X' },
      { t: 'Nút Stop / dừng khẩn đấu **thường đóng**', c: 'Trong chương trình viết tiếp điểm **thường mở** `LD X1` / `AND X1`: bình thường X1 ON, nhấn nút hoặc đứt dây thì X1 OFF → máy dừng' },
      { t: 'Không được làm', c: '**Không** đấu nguồn 24V bên ngoài vào chân 24V của PLC. Dùng nguồn ngoài thì chỉ nối chung 0V' }
    ],
    buoc: [
      '**Đấu:** cảm biến NPN: nâu +24V, xanh 0V, đen vào X. FX3U: nối S/S với 24V (NPN) hoặc 0V (PNP).',
      '**Cấp điện, nhìn đèn:** che cảm biến hoặc bấm nút → **đèn LED chân X trên PLC phải sáng**. Chưa sáng thì chưa viết chương trình vội.',
      '**Viết chương trình:** nạp mạch thử bên dưới.',
      '**Thử:** bật chế độ giám sát (monitor) trong phần mềm, bấm nút xem tiếp điểm X đổi màu.'
    ],
    mach: {
      tieu: 'Mạch thử: Start / Stop (Stop đấu thường đóng) + nút bật tắt luân phiên',
      tinh: 'X1 là nút Stop **đấu thường đóng**, nên bình thường X1 đang ON (ô X1 bật sẵn). Nhấn Start X0: M0 tự giữ, Y0 chạy. Tắt X1 (như nhấn Stop hoặc đứt dây): M0 nhả. Mỗi lần nhấn X2 thì Y1 đổi trạng thái.',
      ladder: [
        { s: [{ k: 'par', b: [[{ k: 'no', a: 'X0', n: 'Start' }], [{ k: 'no', a: 'M0', n: 'Tự giữ' }]] }, { k: 'no', a: 'X1', n: 'Stop (NC)' }], o: [{ k: 'coil', a: 'M0', n: 'Chạy' }] },
        { s: [{ k: 'no', a: 'M0', n: 'Chạy' }], o: [{ k: 'coil', a: 'Y0', n: 'Động cơ' }] },
        { s: [{ k: 'p', a: 'X2', n: 'Nút đèn' }], o: [{ k: 'box', t: 'ALT Y1', op: { op: 'alt', a: 'Y1' } }] }
      ],
      il: {
        fx: 'LD   X0      ; Start\nOR   M0      ; tự giữ\nAND  X1      ; Stop đấu thường đóng → viết thường mở\nOUT  M0\nLD   M0\nOUT  Y0      ; động cơ\nLDP  X2      ; nút đèn\nALT  Y1      ; bật/tắt luân phiên',
        xj: 'LD   X0      ; Start\nOR   M0      ; tự giữ\nAND  X1      ; Stop đấu thường đóng → viết thường mở\nOUT  M0\nLD   M0\nOUT  Y0      ; động cơ\nLDP  X2      ; nút đèn\nALT  Y1      ; bật/tắt luân phiên'
      },
      sim: true, vao: [{ a: 'X0', n: 'Start' }, { a: 'X1', n: 'Stop (NC)', kieu: 'gat' }, { a: 'X2', n: 'Nút đèn' }], dau: { X1: true }, xem: ['M0', 'Y0', 'Y1'],
      ghi: 'Nút Stop đấu thường mở (ít dùng) thì mới viết `ANI X1`.'
    },
    chinh: ['ld-out', 'and-or', 'suon', 'set-rst', 'alt', 'cnt'],
    them: ['pls', 'inc-dec', 'ss16', 'zcp', 'sftl', 'ldd', 'tmr'],
    dauday: [
      '**Rơ-le nhiệt, nút dừng khẩn, công tắc giới hạn hành trình:** luôn đấu **thường đóng**. Đứt dây thì máy tự dừng, an toàn hơn đấu thường mở.',
      '**Nguồn 24V trên PLC chỉ đủ vài cảm biến** (xem bảng trên). Nhiều cảm biến hoặc van thì dùng bộ nguồn 24V riêng, nối chung 0V với PLC.',
      '**Cảm biến NPN không chạy với ngõ vào PNP** (và ngược lại). Mua cảm biến phải đúng loại với PLC.',
      '**Nút bị dội** (rung tiếp điểm) làm đếm sai: dùng `LDP` (sườn lên), hoặc lọc bằng timer vài chục ms.',
      'Xung nhanh (encoder, quá khoảng vài chục Hz) không đọc bằng chân X thường được: dùng bộ đếm tốc độ cao (trang Encoder).'
    ],
    doloi: [
      { id: 'nc', hoi: 'Nút Stop đấu thường đóng thì viết LD hay LDI?', b: ['Viết **thường mở**: `LD X1` hoặc `AND X1`.', 'Lý do: bình thường mạch ngoài đang đóng nên X1 = ON. Nhấn Stop hoặc đứt dây thì X1 = OFF → tiếp điểm thường mở hở ra → máy dừng.', 'Nếu lỡ viết `ANI X1` (thường đóng) thì máy **không chạy được**, vì X1 luôn ON làm hở mạch.'] },
      { id: 'led', hoi: 'Bấm nút / che cảm biến mà đèn LED chân X không sáng', b: ['FX3U: kiểm tra dây nối **S/S** (với 24V nếu cảm biến NPN, với 0V nếu PNP).', 'Kiểm tra đúng **loại cảm biến NPN/PNP** với ngõ vào PLC.', 'Đo áp giữa chân X và 0V khi cảm biến tác động. Kiểm tra dây nâu/xanh của cảm biến đã có 24V chưa (đèn trên cảm biến có sáng không).', 'Nếu đèn LED sáng mà chương trình không nhận: kiểm tra địa chỉ X trong chương trình. X đánh số **bát phân** (X7 xong là X10, không có X8, X9).'] }
    ],
    tq: ['KW3U/KK3U: ngõ vào loại NPN. Xem nhãn và manual đi kèm máy, mỗi hãng PLC nhái đấu chân chung có thể khác.'],
    nguon: 'FX3U Hardware Manual (JY997D16501) tr.65, tr.180 · Xinje XD/XL Hardware Manual PD01 tr.97–98'
  },
  {
    id: 'ra', icon: '⚡', ten: 'Relay, contactor & xi lanh', gom: 'Đèn, còi, rơ-le trung gian, contactor động cơ, van điện từ xi lanh',
    tu: 'relay role contactor khoi dong tu van dien tu xi lanh xylanh den coi ngo ra output transistor diode rc',
    la_gi: 'PLC **bật/tắt** tải qua chân Y. Xi lanh cần thêm cảm biến hành trình và timer báo kẹt.',
    nho: [
      { t: 'Ngõ ra **transistor** (T/MT)', fx: '5–30 VDC · **0,5 A/điểm** · 0,8 A cho mỗi nhóm chung 4 điểm', xj: '5–30 VDC · **0,3 A/điểm** · 0,5 A cho mỗi 4 điểm' },
      { t: 'Ngõ ra **relay** (R/MR)', fx: '≤240 VAC / ≤30 VDC · **2 A/điểm** · 8 A/chung 4 điểm', xj: '≤250 VAC / ≤30 VDC · **3 A** tải trở · 80 VA tải cảm' },
      { t: 'Contactor cuộn 220 VAC với PLC transistor', c: 'Phải qua **rơ-le trung gian 24 VDC**. Không nối thẳng' },
      { t: 'Chống nhiễu cuộn hút', c: 'Tải cảm **DC**: diode song song cuộn dây · tải cảm **AC**: mạch RC (tụ ≈ 0,1 µF, trở 100–200 Ω)' },
      { t: 'Van xi lanh 5/2', c: '**Đơn** (1 cuộn): 1 chân Y · **Kép** (2 cuộn): 2 chân Y, **khóa chéo** để không bật cả hai cuộn cùng lúc' }
    ],
    buoc: [
      '**Đấu:** cấp nguồn cho chân **COM** của nhóm ngõ ra (transistor: 24 VDC; relay: nguồn của tải). Tải nối giữa chân Y và nguồn.',
      '**Kiểm tra tải:** cuộn hút có đúng điện áp không, dòng có quá giới hạn của chân Y không (bảng trên).',
      '**Viết chương trình:** mỗi chân Y chỉ `OUT` ở **một chỗ**. Chế độ tay/tự động viết ra bit M riêng, cuối chương trình mới gom lại ra Y.',
      '**Thử:** dùng chức năng ép (force) hoặc nút tay bật từng Y, nghe tiếng rơ-le, nhìn van có tác động không.'
    ],
    mach: {
      tieu: 'Mạch thử: xi lanh có cảm biến "tới" và báo lỗi kẹt sau 3 giây',
      tinh: 'Nhấn X0: bật van Y0 đẩy xi lanh. Cảm biến X3 (xi lanh đã tới) tắt van. Nếu van đang bật mà sau 3 s chưa thấy X3 thì bật đèn lỗi Y5 và **tắt van** cho an toàn. Nhấn X4 để xóa lỗi.',
      ladder: [
        { s: [{ k: 'p', a: 'X0', n: 'Đẩy' }], o: [{ k: 'set', a: 'Y0', n: 'Van đẩy' }] },
        { s: [{ k: 'no', a: 'X3', n: 'Đã tới' }], o: [{ k: 'rst', a: 'Y0' }] },
        { s: [{ k: 'no', a: 'Y0', n: 'Van đẩy' }, { k: 'nc', a: 'X3', n: 'Chưa tới' }], o: [{ k: 'box', t: { fx: 'OUT T0 K30', xj: 'TMR T0 K30 K100' }, op: { op: 'tmr', a: 'T0', pre: 'K30', unit: 100 } }] },
        { s: [{ k: 'no', a: 'T0', n: 'Quá 3 s' }], o: [{ k: 'set', a: 'Y5', n: 'Đèn lỗi kẹt' }, { k: 'rst', a: 'Y0', n: 'Tắt van' }] },
        { s: [{ k: 'no', a: 'X4', n: 'Xóa lỗi' }], o: [{ k: 'rst', a: 'Y5' }] }
      ],
      il: {
        fx: 'LDP  X0        ; nút đẩy\nSET  Y0        ; bật van\nLD   X3        ; cảm biến đã tới\nRST  Y0\nLD   Y0\nANI  X3\nOUT  T0 K30    ; 30 × 100 ms = 3 s\nLD   T0\nSET  Y5        ; đèn lỗi kẹt\nRST  Y0        ; kẹt thì tắt van cho an toàn\nLD   X4\nRST  Y5        ; xóa lỗi',
        xj: 'LDP  X0        ; nút đẩy\nSET  Y0        ; bật van\nLD   X3        ; cảm biến đã tới\nRST  Y0\nLD   Y0\nANI  X3\nTMR  T0 K30 K100 ; 30 × 100 ms = 3 s\nLD   T0\nSET  Y5        ; đèn lỗi kẹt\nRST  Y0        ; kẹt thì tắt van cho an toàn\nLD   X4\nRST  Y5        ; xóa lỗi'
      },
      sim: true, vao: [{ a: 'X0', n: 'Đẩy' }, { a: 'X3', n: 'Cảm biến tới', kieu: 'gat' }, { a: 'X4', n: 'Xóa lỗi' }], xem: ['Y0', 'T0', 'TD0', 'Y5'],
      ghi: 'Thử: nhấn X0 rồi để yên (xi lanh "kẹt") → 3 s sau Y5 sáng, Y0 tắt. Nhấn X0 rồi bật X3 trước 3 s → không báo lỗi.'
    },
    chinh: ['ld-out', 'set-rst', 'and-or', 'tmr', 'nhay', 'stl', 'mc'],
    them: ['buoc-d', 'mps', 'cnt', 'sftl', 'alt', 'tmr-a'],
    dauday: [
      '**Một chân Y chỉ OUT ở một chỗ.** Viết OUT Y0 hai lần thì lệnh viết sau thắng, máy chạy sai mà không báo lỗi.',
      '**Van 5/2 kép:** viết khóa chéo `ANI Y1` trước cuộn Y0 và `ANI Y0` trước cuộn Y1.',
      '**Đèn LED Y sáng mà tải không chạy:** thường do chân **COM** của nhóm ngõ ra chưa có nguồn, hoặc tải cần dòng lớn hơn chân Y chịu được.',
      '**Đèn sợi đốt, tụ điện** có dòng khởi động lớn gấp 10–40 lần, có thể làm hỏng tiếp điểm. Tính theo dòng khởi động.',
      'Ngõ ra relay **không dùng để phát xung** (servo, step) được.'
    ],
    doloi: [
      { id: 'led-y', hoi: 'Đèn LED chân Y sáng nhưng relay / van ngoài không hút', b: ['Kiểm tra nguồn đã cấp vào **chân COM** của nhóm ngõ ra đó chưa.', 'Đo điện áp hai đầu cuộn hút khi Y ON. Không có áp: kiểm tra dây, cầu chì.', 'Có áp mà không hút: cuộn hút sai điện áp (ví dụ cuộn 220 VAC mà cấp 24 VDC) hoặc cuộn hỏng.'] },
      { id: 'khong-on', hoi: 'Chương trình đã ON mà đèn LED Y không sáng', b: ['Kiểm tra PLC đang **RUN**.', 'Tìm xem Y đó có bị `OUT` ở **hai chỗ** không (chỗ sau đang ghi OFF).', 'Bật giám sát (monitor) xem dòng ladder có thông tới cuộn Y không.'] }
    ],
    nguon: 'FX3U Hardware Manual tr.69, tr.71, tr.253 · Xinje XD/XL Hardware Manual PD01 tr.126, tr.130–131'
  },
  {
    id: 'servo', icon: '⚙️', ten: 'Servo & động cơ bước', gom: 'Phát xung điều khiển vị trí, tốc độ, về gốc',
    tu: 'servo step dong co buoc phat xung dinh vi vi tri ve goc jog pulse driver vitme',
    la_gi: 'PLC phát **xung** cho driver: **số xung = quãng đường**, **tần số = tốc độ**, thêm một chân **chiều**.',
    tinh: 'xung',
    nho: [
      { t: 'Đổi mm ra xung', c: '**Số xung = quãng đường (mm) ÷ bước vít me (mm) × số xung/vòng của driver**. Ví dụ vít me 5 mm, 1000 xung/vòng, chạy 10 mm = 2000 xung' },
      { t: 'Chân xung, tần số', fx: '**Y000–Y002**, tối đa **100 kHz**', xj: 'XD3: **Y0, Y1**, tối đa **100 kHz**. 100–200 kHz: mắc trở **500 Ω** từ chân ra lên 24V' },
      { t: 'Cách ra lệnh', fx: '**Giữ điều kiện ON** suốt lúc chạy. Tắt giữa chừng là trục giảm tốc dừng', xj: 'Kích bằng **sườn lên** (`LDP`), kích một lần là chạy tới đích. Dừng giữa chừng phải dùng lệnh `STOP`' },
      { t: 'Cờ đang chạy · vị trí hiện tại', fx: '**M8340** (Y000 đang phát) · **D8340** (32 bit) · xong lệnh: **M8029**', xj: '**SM1000** (Y0 đang phát) · **HSD0** (32 bit)' },
      { t: 'Thời gian tăng / giảm tốc', fx: '**D8348** tăng tốc, **D8349** giảm tốc (Y000, ms, mặc định 100)', xj: 'Ghi thẳng trong lệnh DRVI/DRVA (toán hạng thứ 3, ms)' }
    ],
    buoc: [
      '**Cài driver:** kiểu xung **Pulse + Direction** (xung + chiều), số xung/vòng, bật tín hiệu **Servo ON** (SON).',
      '**Đấu:** chân xung (Y0) và chân chiều (Y4) vào driver, chung 0V. Driver chỉ nhận 5 V thì xem manual driver về điện trở hạn dòng hoặc chọn driver có ngõ vào 24 V.',
      '**Cài PLC:** Xinje: *PLC Config → Pulse* (chân chiều, tham số về gốc). FX3U: cài D8348/D8349 nếu cần.',
      '**Thử 1 lệnh chạy tương đối** (mạch bên dưới), tốc độ thấp 1000 Hz, xem trục có chạy đúng 1000 xung không.'
    ],
    mach: {
      tieu: 'Mạch thử: nhấn X0 chạy thêm 1000 xung ở 1000 Hz',
      tinh: 'Xinje: kích một lần bằng sườn, chỉ ra lệnh khi trục đang đứng yên (SM1000 OFF). FX3U: phải giữ điều kiện ON tới khi chạy xong, dùng M0 tự giữ và xóa M0 khi M8029 báo xong.',
      ladder: {
        fx: [
          { s: [{ k: 'p', a: 'X0', n: 'Chạy thử' }], o: [{ k: 'set', a: 'M0', n: 'Đang lệnh' }] },
          { s: [{ k: 'no', a: 'M0' }], o: [{ k: 'box', t: 'DDRVI K1000 K1000 Y0 Y4' }] },
          { s: [{ k: 'no', a: 'M8029', n: 'Xong' }], o: [{ k: 'rst', a: 'M0' }] }
        ],
        xj: [
          { s: [{ k: 'p', a: 'X0', n: 'Chạy thử' }, { k: 'nc', a: 'SM1000', n: 'Đang chạy' }], o: [{ k: 'box', t: 'DRVI K1000 K1000 K100 Y0 Y4' }] }
        ]
      },
      il: {
        fx: 'LDP   X0\nSET   M0                  ; giữ lệnh cho tới khi xong\nLD    M0\nDDRVI K1000 K1000 Y0 Y4   ; 1000 xung, 1000 Hz, xung Y0, chiều Y4\nLD    M8029                ; đọc ngay sau lệnh xung\nRST   M0',
        xj: 'LDP   X0\nANI   SM1000               ; trục đang đứng yên\nDRVI  K1000 K1000 K100 Y0 Y4 ; 1000 xung, 1000 Hz, tăng/giảm tốc 100 ms'
      },
      sim: false,
      ghi: 'Số xung có thể âm để chạy lùi. Sau khi chạy, xem vị trí ở `D8340` (FX3U) hoặc `HSD0` (Xinje) phải tăng 1000.'
    },
    chinh: ['drvi', 'drva', 'zrn', 'plsv', 'stop', 'co-xung', 'ss32'],
    them: ['mul-div', 'buoc-d', 'stl', 'tmr'],
    dauday: [
      'Phải dùng PLC **ngõ ra transistor** (XD3-16**T**, FX3U-xx**MT**). Loại relay không phát xung được.',
      '**Chưa về gốc mà đã chạy tuyệt đối (DRVA):** vị trí 0 là chỗ PLC bật nguồn, không phải gốc máy.',
      '**Ra lệnh mới khi trục còn chạy:** lệnh mới bị bỏ qua hoặc chen vào. Luôn kiểm tra cờ đang chạy.',
      '**Chép chương trình FX3U sang Xinje:** phần tự giữ (`OR M8340`) phải bỏ, thay bằng kích sườn và `ANI SM1000`. Thêm lệnh `STOP` cho nút dừng.',
      '**So sánh vị trí** dùng so sánh **32 bit** (`LDD=` FX3U, `DLD=` Xinje).',
      'Dây xung đi riêng, xa dây động lực servo. Dây dài hoặc nhiễu thì trục chạy thiếu, thừa xung.'
    ],
    doloi: [
      { id: 'khong-quay', hoi: 'Trục không quay', b: ['Nhìn **đèn LED Y0** khi ra lệnh: có nháy (sáng mờ) không. Không nháy → lỗi chương trình (xem bước 4).', 'Xem vị trí **D8340 / HSD0** có nhảy số không. Có nhảy mà trục đứng yên → lỗi dây hoặc driver.', 'Driver đã **Servo ON** chưa, đang báo lỗi gì, có đúng chế độ **Pulse + Direction** không.', 'Lệnh có chạy không: FX3U điều kiện có **giữ ON** không; Xinje có đang kẹt ở **SM1000 = ON** (lệnh trước chưa xong) không.', 'Có đang chạm **công tắc giới hạn hành trình** không.'] },
      { id: 'mot-chieu', hoi: 'Chỉ quay một chiều / chạy ngược chiều', b: ['Kiểm tra dây **chân chiều** (Y4) tới driver.', 'Xinje lệnh PLSF / ZRN: chân chiều cài trong **PLC Config → Pulse**, chưa cài thì chỉ quay một chiều.', 'Ngược chiều: đổi tham số chiều quay trên driver, hoặc đổi dấu số xung.'] },
      { id: 'sai-quang', hoi: 'Chạy sai quãng đường', b: ['Kiểm tra lại **số xung/vòng** cài trên driver và công thức đổi mm (dùng bộ tính ở đầu trang).', 'Trục bị trượt, mất bước (động cơ bước): giảm tốc độ, tăng thời gian tăng tốc.', 'Nhiễu dây xung: dùng cáp chống nhiễu, đi riêng dây động lực.'] }
    ],
    tq: ['KW3U/KK3U: phát xung **Y0–Y3**; Y0, Y1 tối đa **200 kHz**, Y2, Y3 tối đa 50 kHz.', 'Tăng và giảm tốc **gộp chung một ô D8348** (FX3U thật tách D8348 tăng, D8349 giảm).'],
    nguon: 'FX3 Positioning Manual (JY997D16801) tr.27, tr.91–100, tr.109–110 · FX3U Hardware Manual tr.71 · Xinje XD/XL Positioning Manual tr.10–13, tr.65 · manual KW3U tr.6, tr.9'
  },
  {
    id: 'bientan', icon: '🌀', ten: 'Biến tần', gom: 'Chạy/dừng, đặt tần số qua RS485 Modbus hoặc chân điều khiển',
    tu: 'bien tan inverter vfd modbus rs485 tan so motor sd160 timeout 40001',
    la_gi: 'Hai cách: **chân điều khiển** (Y bật FWD/REV, tần số bằng analog) hoặc **RS485 Modbus RTU** (ghi lệnh chạy, tần số vào thanh ghi biến tần).',
    tinh: 'hex',
    nho: [
      { t: 'Cổng RS485', fx: 'Cần adapter **FX3U-485ADP-MB** (FX3U đời 2.40 trở lên). Card **485-BD không chạy Modbus**', xj: 'Có sẵn **COM2** (chân A+, B−), mã cổng trong lệnh là **K2**. Để COM1 cho nạp chương trình' },
      { t: 'Khung truyền mặc định', fx: 'Cài trong tham số truyền thông GX Works2, phải giống biến tần', xj: '**19200, 8 bit, 1 stop, Even, trạm 1**. Đổi cho giống biến tần, rồi **tắt/bật nguồn PLC**' },
      { t: 'Đổi địa chỉ 4xxxx', c: 'Lấy số trừ **40001** rồi đổi sang Hex. Ví dụ 40101 → 100 → **H64**. Dùng bộ tính ở đầu trang' },
      { t: 'Xem kết quả truyền', fx: 'Xem cờ, thanh ghi lỗi của adapter trong manual MODBUS FX3', xj: '**SD160** (COM2): 0 = tốt · 101 = hết thời gian chờ · 180 = lỗi CRC · 401 = sai địa chỉ' },
      { t: 'An toàn bắt buộc', c: 'Cài biến tần **dừng khi mất truyền thông** (timeout). Nút dừng khẩn **đấu cứng** vào biến tần, không chỉ dừng qua Modbus' }
    ],
    buoc: [
      '**Đấu:** A–A, B–B bằng cáp xoắn đôi chống nhiễu. Dây dài: gắn **trở đầu cuối 120 Ω** ở hai đầu xa nhất.',
      '**Cài biến tần:** nguồn lệnh chạy = RS485, nguồn tần số = RS485, số trạm = 1, baud và parity **giống PLC**, timeout = dừng.',
      '**Cài PLC:** Xinje: *PLC Config → Serial Port*, COM2 = Modbus RTU master, ghi xuống rồi **tắt/bật nguồn PLC**. FX3U: cài tham số kênh của adapter 485ADP-MB.',
      '**Thử đọc trước:** đọc 1 thanh ghi (mạch bên dưới), xem SD160 = 0 và giá trị về đúng. Đọc được rồi mới thử ghi lệnh chạy.'
    ],
    mach: {
      tieu: 'Mạch thử: mỗi giây đọc 1 thanh ghi của biến tần',
      tinh: 'Đọc trước cho an toàn: không làm động cơ chạy. Địa chỉ H2103 chỉ là ví dụ, thay bằng địa chỉ "tần số đang chạy" trong manual biến tần của bạn.',
      ladder: {
        fx: [{ s: [{ k: 'no', a: 'M8013', n: 'Nhịp 1 s' }], o: [{ k: 'box', t: 'ADPRW H1 H3 H2103 K1 D20' }] }],
        xj: [{ s: [{ k: 'p', a: 'SM13', n: 'Nhịp 1 s' }], o: [{ k: 'box', t: 'REGR K1 H2103 K1 D20 K2' }] }]
      },
      il: {
        fx: 'LD    M8013\nADPRW H1 H3 H2103 K1 D20   ; trạm 1, mã hàm 03 (đọc), 1 ô → D20',
        xj: 'LDP   SM13\nREGR  K1 H2103 K1 D20 K2   ; trạm 1, đọc 1 ô → D20, cổng COM2'
      },
      sim: false,
      ghi: 'Xinje: sau lệnh xem **SD160**. Bằng 0 là liên lạc tốt; 101 là biến tần không trả lời.'
    },
    chinh: ['modbus-ghi', 'modbus-doc', 'analog', 'bit-trong-word', 'wand'],
    them: ['ld-out', 'set-rst', 'mov'],
    dauday: [
      '**Đảo A/B** là lỗi hay gặp nhất: không liên lạc được, SD160 = 101.',
      'Dây RS485 đi **riêng** với dây động lực ra động cơ (dây ra biến tần gây nhiễu rất mạnh). Lưới chống nhiễu nối đất **một đầu**.',
      '**Địa chỉ thanh ghi và giá trị lệnh chạy khác nhau theo hãng** biến tần (H2000/H2001 chỉ là ví dụ). Luôn tra manual biến tần.',
      'Tần số thường có đơn vị **0,01 Hz** (5000 = 50,00 Hz), tùy hãng.',
      'Cách dùng **chân điều khiển** (Y bật FWD, analog đặt tần số) đơn giản hơn: hợp máy chỉ cần vài tốc độ cố định.'
    ],
    doloi: [
      { id: 'loi-101', hoi: 'Biến tần không trả lời (SD160 = 101)', b: ['Kiểm tra **baud, parity, số trạm** hai bên giống nhau.', 'Đổi chỗ hai dây **A và B** thử.', 'Xinje: đã **tắt/bật nguồn PLC** sau khi đổi cài đặt COM2 chưa.', 'Biến tần đã chọn nguồn lệnh = RS485 chưa, có đúng trạm không.', 'Dây dài: thêm trở đầu cuối 120 Ω.'] },
      { id: 'loi-crc', hoi: 'Lúc được lúc không (SD160 = 100 / 180)', b: ['Nhiễu: dùng cáp xoắn đôi có lưới chống nhiễu, nối đất một đầu.', 'Tách dây RS485 khỏi dây động lực.', 'Thêm trở đầu cuối 120 Ω, giảm tốc độ baud.'] },
      { id: 'loi-401', hoi: 'Có trả lời nhưng báo sai địa chỉ (SD160 = 401)', b: ['Quên trừ 40001, hoặc nhầm số thập phân với Hex (dùng bộ tính đầu trang).', 'Thanh ghi đó không cho đọc/ghi bằng mã hàm đang dùng: xem lại manual biến tần.'] }
    ],
    tq: ['KW3U/KK3U: có sẵn **2 cổng RS485**, dùng ADPRW **không cần adapter**. Cài cổng 1 bằng **D8400/D8401** (cổng 2: D8420/D8421).', 'Mặc định hai cổng chạy giao thức nạp chương trình, khung **19200, 7 bit, Even, 1** (7 bit, khác Xinje). Phải cài sang MODBUS RTU. **Gạt công tắc về STOP là cổng tự quay về giao thức nạp chương trình.**'],
    nguon: 'FX Data Communication Manual (JY997D16901) tr.40, tr.52 · Xinje XD/XL Instruction Manual tr.285, tr.305–306, tr.336 · manual KW3U tr.9, tr.11–12'
  },
  {
    id: 'encoder', icon: '🎯', ten: 'Encoder', gom: 'Đếm xung tốc độ cao, đo chiều dài, vị trí',
    tu: 'encoder dem toc do cao hsc xung ab do chieu dai line driver open collector',
    la_gi: 'Encoder quay một vòng phát số xung cố định. Hai pha **A/B** cho biết cả **chiều quay**. Phải dùng **bộ đếm tốc độ cao**.',
    nho: [
      { t: 'Bộ đếm 2 pha A/B', fx: '**C251**: pha A = X0, pha B = X1. Tối đa **50 kHz** (2 pha)', xj: '**HSC0** với lệnh `CNT_AB`: thường pha A = X0, pha B = X1 (xem bảng HSC của model). X0, X1 đếm 2 pha thường tới **50 kHz** (1 pha 80 kHz)' },
      { t: 'Đọc số đếm', fx: '`DMOV C251 D0`', xj: '`DMOV HSCD0 D0` (đọc **HSCD0**, không phải HSC0)' },
      { t: 'Bắt buộc', c: 'Lệnh đếm phải kích **liên tục** (`LD M8000` / `LD SM0`). Số đếm là **32 bit**: đọc bằng `DMOV`, so sánh 32 bit' },
      { t: 'Đổi ra chiều dài', c: '**Chiều dài (mm) = số đếm × chu vi bánh xe (mm) ÷ (xung/vòng × hệ số nhân 1/2/4)**' },
      { t: 'Điện áp encoder', c: 'Xem tem: **5 V** hay **12–24 V**. Cấp nhầm 24V cho encoder 5V là cháy' }
    ],
    buoc: [
      '**Kiểm tra encoder:** điện áp nguồn (5 V hay 12–24 V), kiểu ngõ ra (NPN open collector hay line driver 5 V vi sai).',
      '**Đấu:** pha A, B vào **đúng chân đếm tốc độ cao** (bảng trên), cáp chống nhiễu, đi riêng dây động lực.',
      '**Cài:** Xinje: hệ số nhân (1/2/4) trong *PLC Config*. FX3U: C251 đếm 1 lần; muốn nhân 4 xem cờ M8198 (C251, C252).',
      '**Thử:** nạp mạch bên dưới, **xoay trục bằng tay**, xem D0 tăng khi quay thuận, giảm khi quay ngược.'
    ],
    mach: {
      tieu: 'Mạch thử: đếm encoder vào D0, nhấn X10 để xóa',
      ladder: {
        fx: [{ s: [{ k: 'no', a: 'M8000', n: 'Luôn ON' }], o: [{ k: 'box', t: 'OUT C251 K999999' }, { k: 'box', t: 'DMOV C251 D0' }] }, { s: [{ k: 'p', a: 'X10', n: 'Xóa' }], o: [{ k: 'box', t: 'RST C251' }] }],
        xj: [{ s: [{ k: 'no', a: 'SM0', n: 'Luôn ON' }], o: [{ k: 'box', t: 'CNT_AB HSC0 K999999' }, { k: 'box', t: 'DMOV HSCD0 D0' }] }, { s: [{ k: 'p', a: 'X10', n: 'Xóa' }], o: [{ k: 'box', t: 'RST HSC0' }] }]
      },
      il: {
        fx: 'LD   M8000\nOUT  C251 K999999   ; đếm 2 pha X0, X1\nDMOV C251 D0        ; D0, D1 = số đếm\nLDP  X10\nRST  C251           ; xóa',
        xj: 'LD   SM0\nCNT_AB HSC0 K999999 ; đếm 2 pha\nDMOV HSCD0 D0       ; D0, D1 = số đếm\nLDP  X10\nRST  HSC0           ; xóa'
      },
      sim: false
    },
    chinh: ['hsc', 'ss32', 'mov', 'mul-div', 'set-rst'],
    them: ['cnt-32', 'float'],
    dauday: [
      '**Encoder NPN (open collector)** nối thẳng ngõ vào NPN của PLC. **Line driver (5 V vi sai)** cần bộ chuyển đổi, hoặc PLC/module có ngõ vào vi sai.',
      '**Dùng counter thường (C0, CNT)** cho encoder: đếm thiếu xung.',
      '**Kích lệnh đếm bằng sườn**: bộ đếm không chạy.',
      '**FX3U:** đã dùng X0, X1 cho C251 thì không dùng được C235, C236 nữa (trùng chân).',
      'Đọc số đếm bằng `MOV` (16 bit): số quá 32767 thì hiện sai. Luôn dùng `DMOV`.'
    ],
    doloi: [
      { id: 'khong-dem', hoi: 'Encoder không đếm', b: ['**Xoay trục bằng tay**, nhìn đèn LED X0, X1 có nháy không. Không nháy → kiểm tra nguồn encoder, dây, kiểu NPN/PNP.', 'Lệnh đếm đã đặt dưới **`M8000` / `SM0`** chưa (kích liên tục).', 'Xinje: đang đọc **HSCD0** chưa (không phải HSC0).'] },
      { id: 'dem-nguoc', hoi: 'Quay thuận mà số đếm giảm', b: ['Đổi chỗ hai dây **pha A và pha B**.', 'Hoặc đảo dấu trong chương trình khi tính chiều dài.'] },
      { id: 'dem-sai', hoi: 'Đếm thiếu / nhảy số lung tung', b: ['Dây encoder chung máng với dây động lực: tách riêng, dùng cáp chống nhiễu.', 'Tốc độ quá tần số tối đa của bộ đếm (bảng trên).', 'Kiểm tra hệ số nhân (1/2/4) dùng trong công thức có đúng với cài đặt không.'] }
    ],
    tq: ['KW3U/KK3U: đếm tốc độ cao tối đa **20 kHz**: C235–C238 đếm 1 pha (X0–X3), **C251 (X0, X1)** và **C253 (X2, X3)** đếm 2 pha. **M8198 ON** thì C251 đếm nhân 4.'],
    nguon: 'FX3U Hardware Manual tr.44, tr.219 · Xinje XD/XL Hardware Manual tr.115–116 · Xinje Instruction Manual tr.252 · manual KW3U tr.8'
  },
  {
    id: 'hmi', icon: '🖥️', ten: 'Màn hình HMI', gom: 'Nút ảo, hiển thị số, nhập thông số, giữ khi mất điện',
    tu: 'hmi man hinh touch cam ung kinco xinje ts2 nut ao thong so touchwin communicating',
    la_gi: 'HMI đọc, ghi **thẳng vào bộ nhớ PLC** theo địa chỉ: nút ảo → M, hiển thị → D, ô nhập → D/HD. PLC không cần lệnh riêng.',
    nho: [
      { t: 'Phần mềm HMI Xinje', c: 'Dòng **TS** (TS2-700…) dùng **TouchWin Pro**. Dòng TG, TH… dùng TouchWin thường. Không dùng lẫn được' },
      { t: 'Mật khẩu nạp TouchWin Pro', c: 'Mặc định **123456**. Muốn sau này đọc ngược project từ màn về máy tính: khi nạp phải tích **Allow project upload**' },
      { t: 'Ô nhập thông số (phải giữ khi mất điện)', fx: 'Vùng D giữ: **D200–D511** (mặc định, đổi được) và **D512–D7999** (luôn giữ)', xj: 'Chỉ vùng **H** giữ: **HD**, HM… (D thường **mất** khi tắt nguồn)' },
      { t: 'Khung truyền PLC Xinje mặc định', c: '**19200, 8 bit, 1 stop, Even, trạm 1** (COM1 RS232 hoặc COM2 RS485)' },
      { t: 'Nút ảo', c: 'Dùng kiểu **nhấn giữ** (momentary), hoặc PLC tự `RST` sau khi xử lý: tránh kẹt ON khi đứt cáp' }
    ],
    buoc: [
      '**Đấu cáp:** HMI ↔ PLC qua cổng COM1 (RS232) hoặc COM2 RS485 (A, B). Sơ đồ chân cáp theo manual kết nối của HMI (TS: *TS HMI Communication Manual*).',
      '**Trong TouchWin Pro:** chọn đúng **model PLC** và **cổng** (PLC port), baud/parity/trạm **giống PLC**.',
      '**Nạp project xuống màn** (mật khẩu nạp mặc định 123456).',
      '**Thử:** một nút ảo bật M0, một ô hiển thị D0. Bấm nút, xem PLC nhận M0 (monitor trong XDPPro / GX Works2).'
    ],
    mach: {
      tieu: 'Mạch thử: nút ảo HMI chạy động cơ, ô nhập đặt thời gian',
      tinh: 'M10 là nút ảo "Chạy" trên HMI. Thời gian chạy đặt trên HMI lưu ở vùng giữ (FX3U D200, Xinje HD0) nên tắt nguồn không mất. D0 hiển thị lên HMI số giây đã chạy.',
      ladder: {
        fx: [
          { s: [{ k: 'no', a: 'M10', n: 'Nút HMI' }], o: [{ k: 'box', t: 'OUT T0 D200' }, { k: 'coil', a: 'Y0', n: 'Động cơ' }] },
          { s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'MOV T0 D0' }] }
        ],
        xj: [
          { s: [{ k: 'no', a: 'M10', n: 'Nút HMI' }], o: [{ k: 'box', t: 'TMR T0 HD0 K100' }, { k: 'coil', a: 'Y0', n: 'Động cơ' }] },
          { s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'box', t: 'MOV TD0 D0' }] }
        ]
      },
      il: {
        fx: 'LD   M10        ; nút ảo HMI\nOUT  T0 D200     ; thời gian đặt từ HMI (vùng giữ)\nOUT  Y0\nLD   M8000\nMOV  T0 D0       ; giá trị đang đếm → HMI',
        xj: 'LD   M10        ; nút ảo HMI\nTMR  T0 HD0 K100 ; thời gian đặt từ HMI (vùng giữ HD)\nOUT  Y0\nLD   SM0\nMOV  TD0 D0      ; giá trị đang đếm → HMI (Xinje đọc TD0)'
      },
      sim: false,
      ghi: 'Xinje đọc giá trị đang đếm của timer là **TD0** (FX3U là T0), counter là **CD0** (FX3U là C0).'
    },
    chinh: ['giu-mat-dien', 'td', 'mov', 'bmov', 'bit-trong-word', 'set-rst', 'trd'],
    them: ['fwrt', 'ghep-bit'],
    dauday: [
      '**Thông số nhập từ HMI mất khi tắt nguồn:** trên Xinje đang ghi vào D thường. Chuyển sang **HD**.',
      '**Số 32 bit** (ví dụ vị trí servo) cần ô số kiểu 32 bit trên HMI và lệnh 32 bit (`DMOV`) trong PLC.',
      '**Chuỗi ký tự hiện ngược** hai chữ: bật tùy chọn đổi thứ tự byte cao/thấp (High and low) trên ô chữ.',
      'PLC Xinje có Ethernet: mặc định **tự lấy IP** (DHCP); mạng không có DHCP thì dùng **192.168.6.6**. Đặt HMI cùng dải (ví dụ 192.168.6.10).'
    ],
    doloi: [
      { id: 'loi-comm', hoi: 'HMI treo chữ "communicating" / không kết nối', b: ['Cáp cắm đúng cổng chưa (cổng nối PLC, không phải cổng nạp chương trình của màn).', 'Trong project HMI: đúng **model PLC**, đúng cổng, **baud/parity/trạm** giống PLC.', 'Vừa đổi cài đặt cổng COM của PLC Xinje: phải **tắt/bật nguồn PLC**.', 'Thử lại bằng khung mặc định Xinje 19200, 8, 1, Even, trạm 1.'] },
      { id: 'loi-so', hoi: 'Số hiện sai, quá lớn hoặc âm', b: ['Số 32 bit mà ô HMI để 16 bit (hoặc ngược lại).', 'Sai kiểu số: có dấu / không dấu, BCD, số thực.', 'Đọc nhầm địa chỉ: Xinje timer đang đếm là **TD0**, không phải T0.'] }
    ],
    nguon: 'TouchWin Pro Software Manual tr.19, tr.133 · FX3 Programming Manual tr.91, tr.133 · Xinje Instruction Manual tr.17, tr.285 · Xinje TCP/IP Manual tr.12'
  },
  {
    id: 'analog', icon: '🌡️', ten: 'Analog & nhiệt độ', gom: 'Cảm biến 4–20 mA, 0–10 V, nhiệt độ, áp suất; quy đổi và PID',
    tu: 'analog nhiet do ap suat 4-20ma 0-10v e4ad id10000 qd pid quy doi tuong tu module',
    la_gi: 'Tín hiệu **liên tục** (4–20 mA, 0–10 V) vào **module analog**, module đổi ra số để PLC đọc. Không đi vào chân X.',
    tinh: 'analog',
    nho: [
      { t: 'Module hay dùng', fx: '**FX3U-4AD** (khối gắn phải, đọc bằng `FROM` / `U0\\G10`) hoặc **FX3U-4AD-ADP** (gắn trái)', xj: '**XD-E4AD**: 4 kênh vào, 14 bit, giá trị **0–16383**. XD3-16T-E **không có** analog sẵn' },
      { t: 'Địa chỉ kênh 1', fx: 'FX3U-4AD: ô bộ nhớ đệm **BFM #10** (kênh 1), #11 kênh 2…', xj: 'Module #1: **ID10000**–ID10003. Module #2: ID10100…' },
      { t: 'Bẫy Xinje', c: 'Phải bật **Y10000–Y10003** (công tắc kênh) thì kênh mới chạy, không bật là đọc ra **0**. X10000–X10003 là cờ báo lỗi kênh' },
      { t: 'Chọn dải đo', fx: 'Cài bằng ô bộ nhớ đệm của module (xem manual module)', xj: '*PLC Config → Module Configuration*: chọn 0–10 V / 4–20 mA… ghi xuống rồi **tắt/bật nguồn PLC** mới có tác dụng' },
      { t: 'Quy đổi ra 0–100,0 %', c: '`MUL ID10000 K1000 D100` rồi `DDIV D100 K16383 D110` → D110 = 0–1000. **DDIV chiếm 4 ô** D110–D113 (thương và dư)' }
    ],
    buoc: [
      '**Đấu:** cảm biến vào đúng kênh, đúng kiểu (áp hay dòng). Cáp có lưới chống nhiễu, lưới nối đất **một đầu**.',
      '**Cài module:** Xinje: *Module Configuration* chọn đúng module, dải đo, ghi xuống, **tắt/bật nguồn PLC**. Đèn PWR trên module phải sáng.',
      '**Viết chương trình:** Xinje bật **Y10000** (kênh 1), đọc ID10000. FX3U: đọc BFM #10.',
      '**Thử:** dùng đồng hồ đo tín hiệu thật (mA / V), so với số đọc được bằng bộ tính ở đầu trang.'
    ],
    mach: {
      tieu: 'Mạch thử: bật kênh 1, đọc và quy đổi ra 0–1000 (0,0–100,0 %)',
      ladder: {
        fx: [{ s: [{ k: 'no', a: 'M8000', n: 'Luôn ON' }], o: [{ k: 'box', t: 'FROM K0 K10 D0 K1' }, { k: 'box', t: 'MUL D0 K1000 D100' }, { k: 'box', t: 'DDIV D100 K16000 D110' }] }],
        xj: [{ s: [{ k: 'no', a: 'SM0', n: 'Luôn ON' }], o: [{ k: 'coil', a: 'Y10000', n: 'Bật kênh 1' }, { k: 'box', t: 'MUL ID10000 K1000 D100' }, { k: 'box', t: 'DDIV D100 K16383 D110' }] }]
      },
      il: {
        fx: 'LD   M8000\nFROM K0 K10 D0 K1     ; module số 0, BFM #10 = kênh 1\nMUL  D0 K1000 D100     ; D100, D101 (32 bit)\nDDIV D100 K16000 D110  ; D110 = 0–1000 (16000 = giá trị lớn nhất, tùy dải đo)',
        xj: 'LD   SM0\nOUT  Y10000            ; BẬT kênh 1 (không bật là đọc ra 0)\nMUL  ID10000 K1000 D100 ; D100, D101 (32 bit)\nDDIV D100 K16383 D110   ; D110 = 0–1000 → 0,0–100,0 %'
      },
      sim: false,
      ghi: 'FX3U-4AD: giá trị lớn nhất tùy dải đo (ví dụ 4–20 mA → 0–16000; ±10 V → −32000…+32000). Xem manual module và chỉnh K16000.'
    },
    chinh: ['analog', 'mul-div', 'float', 'pid'],
    them: ['ss16', 'zcp', 'mov'],
    dauday: [
      '**Đọc ra 0 (Xinje):** quên bật Y10000, hoặc chưa tắt/bật nguồn sau khi cài module.',
      '**Nhân trước, chia sau** và dùng phép chia **32 bit** (`DDIV`), để không mất phần lẻ và không tràn số.',
      '**Số nhảy lung tung:** cáp tín hiệu không có lưới chống nhiễu, hoặc đi chung máng với dây động lực. Có thể lấy trung bình nhiều lần đọc.',
      '**Cảm biến 2 dây 4–20 mA** cần nguồn 24V nối tiếp trong mạch: xem sơ đồ trong manual module.'
    ],
    doloi: [
      { id: 'loi-0', hoi: 'Analog đọc ra 0', b: ['Xinje: đã bật **Y10000** (kênh 1) chưa.', 'Đã cài module trong *Module Configuration*, ghi xuống và **tắt/bật nguồn PLC** chưa. Đèn PWR trên module có sáng không.', 'Đọc đúng địa chỉ theo **vị trí module** (#1 = ID10000, #2 = ID10100).', 'Đo tín hiệu thật bằng đồng hồ: cảm biến có ra mA / V không.'] },
      { id: 'loi-max', hoi: 'Analog đọc ra giá trị lớn nhất / báo lỗi kênh', b: ['Đứt dây ở kiểu dòng hoặc chọn sai dải (cảm biến 4–20 mA mà cài 0–10 V).', 'Xinje: xem cờ lỗi kênh **X10000**.', 'Kiểm tra cực tính dây tín hiệu.'] },
      { id: 'loi-nhay', hoi: 'Số đọc dao động, không ổn định', b: ['Dùng cáp có lưới chống nhiễu, lưới nối đất **một đầu**.', 'Tách dây tín hiệu khỏi dây động lực, biến tần.', 'Tăng hệ số lọc trong cài đặt module, hoặc lấy trung bình trong chương trình.'] }
    ],
    tq: ['KW3U/KK3U: có **analog sẵn trên PLC**, không cần module: đọc ở **D6030–D6035**, giá trị **0–4000** ứng với 0–10 V (mặc định; đổi được sang 0–20 mA, NTC). Ra analog: ghi 0–4000 vào **D7030, D7031** → 0–10 V. Không cần lệnh FROM/TO.'],
    nguon: 'Xinje XD Expansion Modules Manual tr.38, tr.51, tr.53 · FX3 Analog Control Manual (JY997D16701) tr.98, tr.107 · manual KW3U tr.10'
  }
];

/* Nút "Quên nhanh" ở đầu trang Thiết bị: mở thẳng hộp dò lỗi tương ứng */
SOTAY.quennhanh = [
  { t: 'Nút Stop thường đóng viết LD hay LDI?', to: 'vao/nc' },
  { t: 'Analog đọc ra 0?', to: 'analog/loi-0' },
  { t: 'Biến tần báo SD160 = 101?', to: 'bientan/loi-101' },
  { t: 'HMI treo "communicating"?', to: 'hmi/loi-comm' },
  { t: 'Servo, step không quay?', to: 'servo/khong-quay' },
  { t: 'Đèn Y sáng mà van không hút?', to: 'ra/led-y' }
];
