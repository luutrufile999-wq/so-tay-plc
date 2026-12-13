/* Nhóm: so sánh, dữ liệu & bộ nhớ */
SOTAY.lenh.push(
{
  id: 'ss16', nhom: 'so-sanh', muc: 'co-ban', nhan: 'giong', tb: ['vao', 'hmi'],
  ten: 'Tiếp điểm so sánh (LD=, LD>, AND<…)',
  tom: 'So sánh hai số, đúng thì tiếp điểm đóng. Dùng như một tiếp điểm bình thường, ghép AND/OR được.',
  fx: { lenh: 'LD>= D0 K50', cu: 'LD□ / AND□ / OR□ (S1) (S2), □ là = <> > < >= <=', ts: [['LD= D0 K5', 'Đóng khi D0 = 5'], ['AND> D0 D1', 'Nối tiếp, đóng khi D0 > D1'], ['OR<> D0 K0', 'Song song, đóng khi D0 ≠ 0']] },
  xj: { lenh: 'LD>= D0 K50', cu: 'LD□ / AND□ / OR□ (S1) (S2), □ là = <> > < >= <=', ts: [['LD= D0 K5', 'Đóng khi D0 = 5'], ['AND> D0 D1', 'Nối tiếp, đóng khi D0 > D1'], ['OR<> D0 K0', 'Song song, đóng khi D0 ≠ 0']] },
  khac: 'Giống nhau với số **16 bit**. Với số 32 bit thì khác, xem lệnh "So sánh 32 bit".',
  vidu: {
    tieu: 'Ví dụ: nhiệt độ từ 50 trở lên thì bật quạt',
    tinh: 'Kéo thanh trượt D0 (nhiệt độ). Từ 50 trở lên thì quạt Y0 chạy. Trên 80 thì còi Y1 kêu.',
    ladder: [
      { s: [{ k: 'cmp', op: '>=', a: 'D0', b: 'K50' }], o: [{ k: 'coil', a: 'Y0', n: 'Quạt' }] },
      { s: [{ k: 'cmp', op: '>', a: 'D0', b: 'K80' }], o: [{ k: 'coil', a: 'Y1', n: 'Còi' }] }
    ],
    il: { fx: 'LD>= D0 K50     ; nhiệt ≥ 50\nOUT  Y0\nLD>  D0 K80     ; nhiệt > 80\nOUT  Y1', xj: 'LD>= D0 K50     ; nhiệt ≥ 50\nOUT  Y0\nLD>  D0 K80     ; nhiệt > 80\nOUT  Y1' },
    sim: true, nhap: [{ a: 'D0', n: 'Nhiệt độ', min: 0, max: 100, gt: 30 }], xem: ['Y0', 'Y1']
  },
  loi: ['So sánh bằng (`=`) với số thay đổi nhanh (vị trí, nhiệt độ) có thể bị "nhảy qua" không bao giờ bằng đúng. Dùng `>=` an toàn hơn.'],
  lq: ['ss32', 'cmp', 'zcp'], tu: ['so sanh', 'lon hon', 'nho hon', 'bang', 'compare', 'nguong'], ma: ['LD=', 'LD>', 'LD<', 'LD>=', 'AND=', 'OR=']
},
{
  id: 'ss32', nhom: 'so-sanh', muc: 'hay-dung', nhan: 'bay', tb: ['servo', 'encoder'],
  ten: 'So sánh 32 bit (LDD= ↔ DLD=)',
  tom: 'So sánh số lớn (vị trí xung, số đếm encoder…). FX3U chèn chữ D **sau** LD/AND/OR. Xinje đặt chữ D **trước**.',
  fx: { lenh: 'LDD>= D0 K100000', cu: 'LDD□ / ANDD□ / ORD□ (S1) (S2)', ts: [['LDD= D8340 K400', 'Vị trí trục Y0 = 400'], ['ANDD> D0 D10', 'So sánh D0-D1 với D10-D11']] },
  xj: { lenh: 'DLD>= D0 K100000', cu: 'DLD□ / DAND□ / DOR□ (S1) (S2)', ts: [['DLD= HSD0 K400', 'Vị trí trục Y0 = 400'], ['DAND> D0 D10', 'So sánh D0-D1 với D10-D11']], ghi: 'Manual Xinje 4-4-1: tiếp điểm so sánh `LD=`, `DLD=`, `ELD=` (số thực).' },
  khac: ['**Bẫy lớn nhất khi chuyển hãng.** Ở Xinje, `LDD` / `ANDD` / `ORD` là lệnh **đọc trực tiếp ngõ vào**, không phải so sánh.', 'Chép nguyên `ANDD= D8340 K400` sang Xinje là sai. Viết đúng: `DAND= HSD0 K400`.', 'Câu dễ nhớ: **"Xinje: chữ D đứng TRƯỚC"** (`DMOV`, `DADD`, `DLD=`, `DAND=`).'],
  vidu: {
    tieu: 'Ví dụ: trục đã tới vị trí 120 000 xung',
    tinh: 'Kéo thanh trượt vị trí. Từ 120 000 trở lên thì Y0 bật (đã tới).',
    ladder: [{ s: [{ k: 'cmp', op: '>=', a: 'D0', b: 'K120000', t: { fx: 'D>= D0 K120000', xj: 'D>= D0 K120000' } }], o: [{ k: 'coil', a: 'Y0', n: 'Đã tới' }] }],
    il: { fx: 'LDD>= D0 K120000   ; so sánh 32 bit\nOUT   Y0', xj: 'DLD>= D0 K120000   ; so sánh 32 bit\nOUT   Y0' },
    sim: true, nhap: [{ a: 'D0', n: 'Vị trí', min: 0, max: 200000, buoc: 1000, gt: 50000 }], xem: ['Y0']
  },
  loi: ['Dùng so sánh 16 bit (`LD>=`) cho số 32 bit: số lớn hơn 32 767 bị hiểu sai.', 'Xinje: gõ `ANDD=` theo thói quen FX3U → thành lệnh đọc chân trực tiếp.'],
  lq: ['ss16', 'ldd', 'co-xung', 'hsc'], tu: ['so sanh 32 bit', 'so lon', 'vi tri', 'bay'], ma: ['LDD=', 'ANDD=', 'ORD=', 'DLD=', 'DAND=', 'DOR=']
},
{
  id: 'cmp', nhom: 'so-sanh', muc: 'hay-dung', nhan: 'giong', tb: [],
  ten: 'So sánh ra 3 bit (CMP)',
  tom: 'So sánh hai số rồi bật **một trong ba bit** liền nhau: lớn hơn, bằng, nhỏ hơn.',
  fx: { lenh: 'CMP D0 K50 M0', cu: 'CMP (S1) (S2) (bit đầu)', ts: [['M0', 'ON khi S1 > S2'], ['M1', 'ON khi S1 = S2'], ['M2', 'ON khi S1 < S2']] },
  xj: { lenh: 'CMP D0 K50 M0', cu: 'CMP (S1) (S2) (bit đầu)', ts: [['M0', 'ON khi S1 > S2'], ['M1', 'ON khi S1 = S2'], ['M2', 'ON khi S1 < S2']] },
  khac: 'Giống nhau. Lệnh chiếm **3 bit** liền nhau: đừng dùng M1, M2 cho việc khác.',
  vidu: {
    tieu: 'Ví dụ: so sánh mức nước với 50',
    ladder: [{ s: [{ k: 'no', a: 'SM0', ta: { fx: 'M8000', xj: 'SM0' } }], o: [{ k: 'box', t: 'CMP D0 K50 M0', op: { op: 'cmp3', a: 'D0', b: 'K50', d: ['M0', 'M1', 'M2'] } }] }],
    il: { fx: 'LD   M8000\nCMP  D0 K50 M0   ; M0 >, M1 =, M2 <', xj: 'LD   SM0\nCMP  D0 K50 M0   ; M0 >, M1 =, M2 <' },
    sim: true, nhap: [{ a: 'D0', n: 'Mức nước', min: 0, max: 100, gt: 20 }], xem: ['M0', 'M1', 'M2']
  },
  loi: ['Điều kiện CMP tắt thì 3 bit **giữ trạng thái cũ**, không tự về OFF.'],
  lq: ['ss16', 'zcp'], tu: ['so sanh 3 bit', 'compare'], ma: ['CMP']
},
{
  id: 'zcp', nhom: 'so-sanh', muc: 'hay-dung', nhan: 'giong', tb: ['vao'],
  ten: 'So sánh trong khoảng (ZCP)',
  tom: 'Kiểm tra một số nằm **dưới**, **trong** hay **trên** một khoảng. Bật một trong ba bit.',
  fx: { lenh: 'ZCP K40 K60 D0 M10', cu: 'ZCP (dưới) (trên) (số cần xét) (bit đầu)', ts: [['M10', 'ON khi số < dưới'], ['M11', 'ON khi dưới ≤ số ≤ trên'], ['M12', 'ON khi số > trên']] },
  xj: { lenh: 'ZCP K40 K60 D0 M10', cu: 'ZCP (dưới) (trên) (số cần xét) (bit đầu)', ts: [['M10', 'ON khi số < dưới'], ['M11', 'ON khi dưới ≤ số ≤ trên'], ['M12', 'ON khi số > trên']], ghi: 'Bản 32 bit: `DZCP`.' },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: áp suất đạt khi nằm trong 40–60',
    ladder: [{ s: [{ k: 'no', a: 'SM0', ta: { fx: 'M8000', xj: 'SM0' } }], o: [{ k: 'box', t: 'ZCP K40 K60 D0 M10', op: { op: 'zcp', lo: 'K40', hi: 'K60', s: 'D0', d: ['M10', 'M11', 'M12'] } }] }],
    il: { fx: 'LD   M8000\nZCP  K40 K60 D0 M10   ; M10 thấp, M11 đạt, M12 cao', xj: 'LD   SM0\nZCP  K40 K60 D0 M10   ; M10 thấp, M11 đạt, M12 cao' },
    sim: true, nhap: [{ a: 'D0', n: 'Áp suất', min: 0, max: 100, gt: 50 }], xem: ['M10', 'M11', 'M12']
  },
  lq: ['cmp', 'ss16'], tu: ['khoang', 'vung', 'gioi han', 'zone'], ma: ['ZCP', 'DZCP']
},
{
  id: 'mov', nhom: 'du-lieu', muc: 'co-ban', nhan: 'giong', tb: ['hmi', 'encoder'],
  ten: 'Chép số (MOV, DMOV)',
  tom: '`MOV` chép một số (16 bit) vào thanh ghi. `DMOV` chép số 32 bit (chiếm **2 ô** liền nhau).',
  fx: { lenh: 'MOV K100 D10', cu: 'MOV (nguồn) (đích) · DMOV (32 bit)', ts: [['K100', 'Nguồn: hằng số hoặc thanh ghi'], ['D10', 'Đích'], ['DMOV K100000 D20', 'Ghi vào D20 và D21']] },
  xj: { lenh: 'MOV K100 D10', cu: 'MOV (nguồn) (đích) · DMOV (32 bit)', ts: [['K100', 'Nguồn: hằng số hoặc thanh ghi'], ['D10', 'Đích'], ['DMOV HSD0 D20', 'Chép vị trí trục vào D20-D21']] },
  khac: 'Giống nhau. FX3U hay dùng `MOVP` để chép một lần; Xinje đặt `LDP` phía trước (xem lệnh "Chạy một lần").',
  vidu: {
    tieu: 'Ví dụ: chọn công thức bằng nút',
    tinh: 'Nhấn X0: tốc độ D10 = 100. Nhấn X1: tốc độ D10 = 250.',
    ladder: [
      { s: [{ k: 'p', a: 'X0', n: 'Công thức 1' }], o: [{ k: 'box', t: 'MOV K100 D10', op: { op: 'mov', s: 'K100', d: 'D10' } }] },
      { s: [{ k: 'p', a: 'X1', n: 'Công thức 2' }], o: [{ k: 'box', t: 'MOV K250 D10', op: { op: 'mov', s: 'K250', d: 'D10' } }] }
    ],
    il: { fx: 'LDP  X0\nMOV  K100 D10\nLDP  X1\nMOV  K250 D10', xj: 'LDP  X0\nMOV  K100 D10\nLDP  X1\nMOV  K250 D10' },
    sim: true, vao: [{ a: 'X0', n: 'Công thức 1' }, { a: 'X1', n: 'Công thức 2' }], xem: ['D10']
  },
  loi: ['`DMOV` vào D10 rồi lại dùng D11 cho việc khác: hai biến đè lên nhau.', 'MOV đặt dưới điều kiện luôn ON thì HMI không ghi đè được (PLC ghi lại mỗi vòng quét).'],
  lq: ['chay-1-lan', 'bmov', 'fmov', 'ghep-bit'], tu: ['chep', 'gan', 'copy', 'move', 'gan gia tri'], ma: ['MOV', 'DMOV', 'MOVP']
},
{
  id: 'chay-1-lan', nhom: 'du-lieu', muc: 'hay-dung', nhan: 'khac', tb: [],
  ten: 'Cho lệnh chạy một lần (MOVP ↔ LDP + MOV)',
  tom: 'Lệnh số (MOV, ADD, INC…) chạy **mỗi vòng quét** khi điều kiện ON. Muốn chạy đúng 1 lần: FX3U thêm chữ **P** vào cuối lệnh, Xinje đặt **tiếp điểm sườn LDP** phía trước.',
  fx: { lenh: 'LD X0 · INCP D0', cu: '(lệnh)P: MOVP, INCP, ADDP, BMOVP…', ts: [['INCP D0', 'Cộng 1 đúng một lần khi X0 vừa ON']] },
  xj: { lenh: 'LDP X0 · INC D0', cu: 'LDP (bit) rồi tới lệnh', ts: [['LDP X0', 'Tiếp điểm chỉ đóng 1 vòng quét'], ['INC D0', 'Lệnh bình thường']], ghi: 'Cách này chắc chắn đúng với mọi lệnh, không phải nhớ lệnh nào có bản P.' },
  khac: 'Thói quen FX3U là thêm chữ P. Sang Xinje dùng **LDP** cho chắc. Cách LDP này cũng đúng trên FX3U.',
  vidu: {
    tieu: 'Ví dụ: mỗi lần nhấn cộng 10',
    ladder: { fx: [{ s: [{ k: 'no', a: 'X0' }], o: [{ k: 'box', t: 'ADDP D0 K10 D0', op: { op: 'add', a: 'D0', b: 'K10', d: 'D0' } }] }], xj: [{ s: [{ k: 'p', a: 'X0' }], o: [{ k: 'box', t: 'ADD D0 K10 D0', op: { op: 'add', a: 'D0', b: 'K10', d: 'D0' } }] }] },
    il: { fx: 'LD   X0\nADDP D0 K10 D0   ; chữ P = một lần', xj: 'LDP  X0          ; sườn lên = một lần\nADD  D0 K10 D0' },
    sim: true, vao: [{ a: 'X0', n: 'Nút' }], xem: ['D0'],
    ghi: 'Mô phỏng chỉ đúng với bản Xinje (có LDP). Bản FX3U trong mô phỏng sẽ cộng liên tục vì mô phỏng không hiểu chữ P.'
  },
  lq: ['suon', 'inc-dec', 'add-sub'], tu: ['mot lan', 'p', 'pulse', 'xung'], ma: ['MOVP', 'INCP', 'ADDP']
},
{
  id: 'bmov', nhom: 'du-lieu', muc: 'hay-dung', nhan: 'giong', tb: ['hmi'],
  ten: 'Chép cả khối (BMOV)',
  tom: 'Chép **nhiều ô liền nhau** một lần. Hay dùng để nạp một bộ công thức.',
  fx: { lenh: 'BMOV D100 D0 K5', cu: 'BMOV (nguồn đầu) (đích đầu) (số ô)', ts: [['D100', 'Ô nguồn đầu tiên'], ['D0', 'Ô đích đầu tiên'], ['K5', 'Chép 5 ô: D100–D104 → D0–D4']] },
  xj: { lenh: 'BMOV HD100 D0 K5', cu: 'BMOV (nguồn đầu) (đích đầu) (số ô)', ts: [['HD100', 'Ô nguồn đầu tiên (HD: giữ khi mất điện)'], ['D0', 'Ô đích đầu tiên'], ['K5', 'Chép 5 ô']] },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: nạp công thức khi nhấn nút',
    ladder: [{ s: [{ k: 'p', a: 'X0', n: 'Nạp' }], o: [{ k: 'box', t: { fx: 'BMOV D100 D0 K5', xj: 'BMOV HD100 D0 K5' } }] }],
    il: { fx: 'LDP  X0\nBMOV D100 D0 K5', xj: 'LDP  X0\nBMOV HD100 D0 K5' },
    sim: false
  },
  lq: ['mov', 'fmov'], tu: ['chep khoi', 'cong thuc', 'block'], ma: ['BMOV']
},
{
  id: 'fmov', nhom: 'du-lieu', muc: 'hay-dung', nhan: 'giong', tb: [],
  ten: 'Điền cùng một số vào nhiều ô (FMOV)',
  tom: 'Ghi **cùng một giá trị** vào nhiều ô liền nhau. Ví dụ xóa 10 ô về 0.',
  fx: { lenh: 'FMOV K0 D0 K10', cu: 'FMOV (giá trị) (đích đầu) (số ô)', ts: [['K0', 'Giá trị cần điền'], ['D0', 'Ô đầu'], ['K10', 'Điền D0–D9']] },
  xj: { lenh: 'FMOV K0 D0 K10', cu: 'FMOV (giá trị) (đích đầu) (số ô)', ts: [['K0', 'Giá trị cần điền'], ['D0', 'Ô đầu'], ['K10', 'Điền D0–D9']], ghi: 'Bản 32 bit: `DFMOV`.' },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: đặt 4 ô bằng 25',
    ladder: [{ s: [{ k: 'p', a: 'X0' }], o: [{ k: 'box', t: 'FMOV K25 D0 K4', op: { op: 'fmov', s: 'K25', list: ['D0', 'D1', 'D2', 'D3'] } }] }],
    il: { fx: 'LDP  X0\nFMOV K25 D0 K4', xj: 'LDP  X0\nFMOV K25 D0 K4' },
    sim: true, vao: [{ a: 'X0', n: 'Nút' }], xem: ['D0', 'D1', 'D2', 'D3']
  },
  lq: ['bmov', 'zrst'], tu: ['dien', 'fill', 'xoa nhieu o'], ma: ['FMOV', 'DFMOV']
},
{
  id: 'zrst', nhom: 'du-lieu', muc: 'hay-dung', nhan: 'giong', tb: [],
  ten: 'Xóa cả vùng (ZRST)',
  tom: 'Xóa một **dải** bit về OFF hoặc dải thanh ghi về 0. Hay dùng khi reset máy, xóa lỗi, reset các bước.',
  fx: { lenh: 'ZRST M0 M50', cu: 'ZRST (đầu) (cuối)', ts: [['ZRST M0 M50', 'Tắt M0–M50'], ['ZRST D0 D99', 'Xóa D0–D99 về 0'], ['ZRST S0 S20', 'Tắt các bước STL']] },
  xj: { lenh: 'ZRST M0 M50', cu: 'ZRST (đầu) (cuối)', ts: [['ZRST M0 M50', 'Tắt M0–M50'], ['ZRST D0 D99', 'Xóa D0–D99 về 0']] },
  khac: 'Giống nhau. Hai đầu phải **cùng loại** (cùng M, cùng D…).',
  vidu: {
    tieu: 'Ví dụ: nút Reset xóa hết lỗi',
    ladder: [{ s: [{ k: 'p', a: 'X7', n: 'Reset' }], o: [{ k: 'box', t: 'ZRST M200 M203', op: { op: 'zrst', list: ['M200', 'M201', 'M202', 'M203'] } }] }],
    il: { fx: 'LDP  X7\nZRST M200 M203   ; xóa lỗi', xj: 'LDP  X7\nZRST M200 M203   ; xóa lỗi' },
    sim: true, vao: [{ a: 'X7', n: 'Reset' }, { a: 'M200', n: 'Lỗi 1', kieu: 'gat' }, { a: 'M201', n: 'Lỗi 2', kieu: 'gat' }], dau: { M200: true, M202: true }, xem: ['M200', 'M201', 'M202', 'M203']
  },
  lq: ['set-rst', 'fmov'], tu: ['xoa', 'reset vung', 'zone reset'], ma: ['ZRST']
},
{
  id: 'ghep-bit', nhom: 'du-lieu', muc: 'nang-cao', nhan: 'khac', tb: ['hmi'],
  ten: 'Ghép 16 bit thành một số (K4M0 ↔ DM0)',
  tom: 'Xem 16 bit liền nhau (ví dụ M0–M15, X0–X17) như **một số 16 bit**. Dùng để đọc cả cụm ngõ vào hoặc bật cả cụm ngõ ra một lần.',
  fx: { lenh: 'MOV K4X0 D0', cu: 'Kn + bit đầu (n nhóm 4 bit)', ts: [['K4X0', '16 bit X0–X17'], ['K2Y0', '8 bit Y0–Y7'], ['K4M0', '16 bit M0–M15']] },
  xj: { lenh: 'MOV DX0 D0', cu: 'DX / DY / DM / DS + bit đầu (16 bit)', ts: [['DX0', '16 bit X0–X17'], ['DY0', '16 bit Y0–Y17'], ['DM0', '16 bit M0–M15']], ghi: 'Ví dụ trong manual Xinje: `MOV DX0 D0`, `MOV K21 DY0`.' },
  khac: ['FX3U ghi `K4M0`, Xinje ghi `DM0`.', 'FX3U chọn được số nhóm (K1–K8). Xinje DX/DY/DM luôn là **16 bit**.'],
  vidu: {
    tieu: 'Ví dụ: bật cùng lúc Y0, Y2, Y4',
    ladder: [{ s: [{ k: 'p', a: 'X0' }], o: [{ k: 'box', t: { fx: 'MOV K21 K2Y0', xj: 'MOV K21 DY0' } }] }],
    il: { fx: 'LDP  X0\nMOV  K21 K2Y0   ; 21 = 0001 0101 → Y0, Y2, Y4 ON', xj: 'LDP  X0\nMOV  K21 DY0    ; 21 = 0001 0101 → Y0, Y2, Y4 ON' },
    sim: false
  },
  lq: ['mov', 'bit-trong-word'], tu: ['ghep bit', 'k4m0', 'dm0', 'nhom bit', 'word tu bit'], ma: ['K4M0', 'K4X0', 'K2Y0', 'DM0', 'DX0', 'DY0']
},
{
  id: 'bit-trong-word', nhom: 'du-lieu', muc: 'nang-cao', nhan: 'giong', tb: ['bientan', 'hmi'],
  ten: 'Lấy một bit trong thanh ghi (D0.5)',
  tom: '`D0.5` là bit số 5 của D0 (bit đếm từ 0 tới 15). Dùng như một tiếp điểm. Tiện khi đọc **từ trạng thái** của biến tần.',
  fx: { lenh: 'LD D0.5', cu: 'Dn.b (b = 0–F)', ts: [['D0.5', 'Bit 5 của D0'], ['D0.A', 'Bit 10 (ghi dạng hexa)']] },
  xj: { lenh: 'LD D0.5', cu: 'Dn.m (m = 0–15)', ts: [['D0.5', 'Bit 5 của D0']] },
  khac: 'Cách ghi giống nhau. Bit trên 9: FX3U ghi chữ hexa (A–F).',
  vidu: {
    tieu: 'Ví dụ: biến tần báo lỗi ở bit 7 của từ trạng thái',
    ladder: [{ s: [{ k: 'no', a: 'D20.7', n: 'Bit lỗi' }], o: [{ k: 'coil', a: 'Y3', n: 'Đèn lỗi' }] }],
    il: { fx: 'LD   D20.7   ; bit 7 của từ trạng thái\nOUT  Y3', xj: 'LD   D20.7   ; bit 7 của từ trạng thái\nOUT  Y3' },
    sim: false
  },
  lq: ['ghep-bit', 'modbus-doc', 'wand'], tu: ['bit', 'tu trang thai', 'status word'], ma: ['D0.5']
},
{
  id: 'giu-mat-dien', nhom: 'du-lieu', muc: 'co-ban', nhan: 'bay', tb: ['hmi'],
  ten: 'Giữ số liệu khi mất điện',
  tom: 'Thông số cài đặt, sản lượng phải còn sau khi tắt nguồn. **FX3U giữ sẵn vùng D200 trở lên. Xinje không giữ D**: chỉ vùng có chữ **H** mới giữ.',
  fx: { lenh: 'D200–D7999', cu: 'Vùng giữ (latch)', ts: [['D200–D511', 'Giữ, đổi được trong tham số'], ['D512–D7999', 'Luôn giữ'], ['M500–M7679', 'Bit giữ'], ['C100–C199', 'Counter giữ'], ['T250–T255', 'Timer cộng dồn giữ']] },
  xj: { lenh: 'HD0–HD999', cu: 'Vùng giữ có chữ H', ts: [['HD', 'Thanh ghi giữ (XD3: HD0–HD999)'], ['HM', 'Bit giữ (HM0–HM959)'], ['HC', 'Counter giữ'], ['HT', 'Timer giữ'], ['HS', 'Bước giữ'], ['FD', 'Flash, ghi bằng FWRT, giữ vĩnh viễn']] },
  khac: ['Câu dễ nhớ: **"có H mới giữ"**.', 'Chuyển chương trình FX3U dùng D1000 làm thông số sang Xinje: tắt nguồn là **mất về 0**. Cách sửa: HMI ghi vào HD, PLC chép HD sang D (hoặc dùng thẳng HD).'],
  vidu: {
    tieu: 'Ví dụ: thông số từ HMI chép sang D',
    tinh: 'HMI ghi tốc độ vào HD4 (Xinje). Phần còn lại của chương trình vẫn dùng D1020 như bản FX3U cũ.',
    ladder: { fx: [{ c: 'FX3U: D1020 tự giữ, HMI ghi thẳng vào D1020', s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'DMUL K3200 D1020 D1025' }] }], xj: [{ s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'box', t: 'DMOV HD4 D1020' }, { k: 'box', t: 'DMUL K3200 D1020 D1025' }] }] },
    il: { fx: 'LD   M8000\nDMUL K3200 D1020 D1025   ; D1020 giữ khi mất điện', xj: 'LD   SM0\nDMOV HD4 D1020           ; HD giữ khi mất điện\nDMUL K3200 D1020 D1025' },
    sim: false
  },
  tq: ['Vùng giữ **hẹp hơn FX3U thật**: chỉ **D200–D1999**, **M500–M999**, S500–S899, C100–C199 và C220–C255.', '**D2000–D7999 và M1000 trở lên bị mất khi tắt nguồn.** Chương trình chép từ máy Mitsubishi thật mà để thông số ở D2000 trở lên sẽ về 0 sau khi cúp điện.'],
  loi: ['Dùng D cho thông số trên Xinje: tắt nguồn mất hết.', 'Ghi FD bằng FWRT liên tục: Flash có giới hạn số lần ghi.'],
  lq: ['fwrt', 'tmr-a', 'mov'], tu: ['giu', 'mat dien', 'cup dien', 'latch', 'luu', 'hd', 'nho'], ma: ['HD', 'HM', 'HC', 'HT', 'D200']
},
{
  id: 'fwrt', nhom: 'du-lieu', muc: 'nang-cao', nhan: 'chi-xj', tb: ['hmi'],
  ten: 'Ghi vào bộ nhớ Flash (FWRT)',
  tom: 'Xinje có vùng **FD** lưu vĩnh viễn (kể cả khi hết pin). Ghi vào bằng lệnh `FWRT`, **chỉ ghi khi cần** (bấm nút Lưu), không ghi liên tục.',
  fx: null,
  khong_fx: 'FX3U không có lệnh tương ứng thường dùng: vùng D giữ (D512 trở lên) đã đủ cho thông số.',
  xj: { lenh: 'FWRT D0 FD0', cu: 'FWRT (nguồn) (FD đích) · FWRT (nguồn) (FD đầu) (số ô)', ts: [['D0', 'Giá trị cần lưu'], ['FD0', 'Ô Flash (XD3: FD0–FD5119)']], ghi: 'Bản 32 bit: `DFWRT`. Manual Xinje 4-5-8.' },
  khac: ['**Không đặt FWRT dưới SM0** (ghi mỗi vòng quét làm hỏng Flash). Luôn kích bằng `LDP`.'],
  vidu: {
    tieu: 'Ví dụ: nút Lưu công thức',
    ladder: { xj: [{ s: [{ k: 'p', a: 'M50', n: 'Nút Lưu' }], o: [{ k: 'box', t: 'FWRT D100 FD0' }] }] },
    il: { xj: 'LDP  M50          ; nút Lưu trên HMI\nFWRT D100 FD0     ; ghi một lần' },
    sim: false
  },
  lq: ['giu-mat-dien'], tu: ['flash', 'luu vinh vien', 'eeprom'], ma: ['FWRT', 'FD']
}
);
