/* Nhóm: tính toán, cấu trúc chương trình */
SOTAY.lenh.push(
{
  id: 'add-sub', nhom: 'tinh', muc: 'co-ban', nhan: 'giong', tb: [],
  ten: 'Cộng, trừ (ADD, SUB)',
  tom: '`ADD S1 S2 D`: D = S1 + S2. `SUB S1 S2 D`: D = S1 − S2. Bản 32 bit là `DADD`, `DSUB`.',
  fx: { lenh: 'ADD D0 K10 D2', cu: 'ADD/SUB (S1) (S2) (D) · DADD/DSUB 32 bit', ts: [['S1, S2', 'Hai số (hằng hoặc thanh ghi)'], ['D', 'Nơi ghi kết quả']] },
  xj: { lenh: 'ADD D0 K10 D2', cu: 'ADD/SUB (S1) (S2) (D) · DADD/DSUB 32 bit', ts: [['S1, S2', 'Hai số (hằng hoặc thanh ghi)'], ['D', 'Nơi ghi kết quả']] },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: tổng = lượt 1 + lượt 2, và đổi chiều tốc độ',
    tinh: 'D2 = D0 + D1. D3 = 0 − D0 (số âm, dùng cho chạy ngược).',
    ladder: [{ s: [{ k: 'no', a: 'SM0', ta: { fx: 'M8000', xj: 'SM0' } }], o: [{ k: 'box', t: 'ADD D0 D1 D2', op: { op: 'add', a: 'D0', b: 'D1', d: 'D2' } }, { k: 'box', t: 'SUB K0 D0 D3', op: { op: 'sub', a: 'K0', b: 'D0', d: 'D3' } }] }],
    il: { fx: 'LD   M8000\nADD  D0 D1 D2   ; D2 = D0 + D1\nSUB  K0 D0 D3   ; D3 = −D0', xj: 'LD   SM0\nADD  D0 D1 D2   ; D2 = D0 + D1\nSUB  K0 D0 D3   ; D3 = −D0' },
    sim: true, nhap: [{ a: 'D0', n: '', min: 0, max: 500, gt: 120 }, { a: 'D1', n: '', min: 0, max: 500, gt: 80 }], xem: ['D2', 'D3']
  },
  loi: ['Cộng dồn vào chính nó (`ADD D0 K1 D0`) mà không có `LDP`: số tăng mỗi vòng quét.', 'Kết quả vượt 32 767: dùng `DADD`.'],
  lq: ['inc-dec', 'mul-div', 'chay-1-lan'], tu: ['cong', 'tru', 'tinh toan', 'add', 'sub'], ma: ['ADD', 'SUB', 'DADD', 'DSUB']
},
{
  id: 'mul-div', nhom: 'tinh', muc: 'hay-dung', nhan: 'giong', tb: ['servo', 'encoder'],
  ten: 'Nhân, chia (MUL, DIV)',
  tom: '`MUL` nhân, `DIV` chia lấy phần nguyên. Kết quả **chiếm nhiều ô**: nhân 16 bit ra 32 bit (2 ô); chia thì ô sau chứa **số dư**.',
  fx: { lenh: 'MUL D0 K10 D10', cu: 'MUL/DIV (S1) (S2) (D) · DMUL/DDIV', ts: [['MUL', 'D, D+1 = kết quả 32 bit'], ['DIV', 'D = thương, D+1 = số dư'], ['DDIV', 'D, D+1 = thương; D+2, D+3 = số dư']] },
  xj: { lenh: 'MUL D0 K10 D10', cu: 'MUL/DIV (S1) (S2) (D) · DMUL/DDIV', ts: [['MUL', 'Kết quả 32 bit (D, D+1)'], ['DIV', 'D = thương, D+1 = số dư'], ['DDIV', 'Thương 2 ô, số dư 2 ô kế tiếp']] },
  khac: ['Giống nhau ở hai hãng.', '**Bẫy hay gặp:** số đầu vào là 16 bit (ví dụ D0 nhập từ HMI) thì dùng **`MUL`**, không dùng `DMUL`. `DMUL D0 …` đọc **cả D0 và D1** thành một số 32 bit: D1 có rác là kết quả sai.', 'Nhớ **chừa ô** cho kết quả: `DDIV ... D110` dùng tới D113, biến kế tiếp đặt từ D114.'],
  vidu: {
    tieu: 'Ví dụ: đổi vòng/phút sang tần số xung (Hz)',
    tinh: 'Động cơ bước 3200 xung/vòng. Tần số = vòng/phút × 3200 ÷ 60. D0 là số 16 bit nên nhân bằng `MUL` (ra 32 bit ở D10-D11), rồi chia 32 bit bằng `DDIV`.',
    ladder: [{ s: [{ k: 'no', a: 'SM0', ta: { fx: 'M8000', xj: 'SM0' } }], o: [{ k: 'box', t: 'MUL D0 K3200 D10', op: { op: 'mul', a: 'D0', b: 'K3200', d: 'D10' } }, { k: 'box', t: 'DDIV D10 K60 D20', op: { op: 'div', a: 'D10', b: 'K60', d: 'D20', du: 'D22' } }] }],
    il: { fx: 'LD   M8000\nMUL  D0 K3200 D10   ; D0 16 bit × 3200 → D10-D11 (32 bit)\nDDIV D10 K60 D20    ; ÷ 60 → Hz (D20-D21), dư D22-D23', xj: 'LD   SM0\nMUL  D0 K3200 D10   ; D0 16 bit × 3200 → D10-D11 (32 bit)\nDDIV D10 K60 D20    ; ÷ 60 → Hz (D20-D21), dư D22-D23' },
    sim: true, nhap: [{ a: 'D0', n: 'Vòng/phút', min: 0, max: 600, buoc: 10, gt: 60 }], xem: ['D10', 'D20', 'D22']
  },
  loi: ['`DMUL D0 K3000 D2` khi D0 là số 16 bit: lệnh đọc luôn D1, ra kết quả sai lúc D1 khác 0. Dùng `MUL`.', 'Kết quả `DDIV` ghi vào D24 thì chiếm luôn D25–D27: đừng dùng D25–D27 cho biến khác.', 'Chia cho 0: lệnh báo lỗi.', 'Nhân hai số 16 bit lớn rồi chỉ đọc D10 (bỏ D11): mất phần cao của kết quả.'],
  lq: ['add-sub', 'float'], tu: ['nhan', 'chia', 'so du', 'quy doi', 'ty le'], ma: ['MUL', 'DIV', 'DMUL', 'DDIV']
},
{
  id: 'inc-dec', nhom: 'tinh', muc: 'co-ban', nhan: 'giong', tb: ['vao'],
  ten: 'Tăng, giảm 1 (INC, DEC)',
  tom: '`INC D0` cộng 1 vào D0. `DEC D0` trừ 1. **Luôn kích bằng sườn** (`LDP`), nếu không sẽ cộng mỗi vòng quét.',
  fx: { lenh: 'INCP D0', cu: 'INC / DEC (D) · INCP / DECP (một lần)', ts: [['INC D0', 'D0 = D0 + 1 mỗi vòng quét khi ON'], ['INCP D0', 'Một lần ở sườn lên']] },
  xj: { lenh: 'LDP X0 · INC D0', cu: 'INC / DEC (D) · DINC / DDEC 32 bit', ts: [['INC D0', 'D0 = D0 + 1 mỗi lần chạy']] },
  khac: 'Giống nhau. Xinje dùng `LDP` thay cho bản `INCP`.',
  vidu: {
    tieu: 'Ví dụ: nút tăng/giảm tốc độ',
    ladder: [
      { s: [{ k: 'p', a: 'X0', n: 'Tăng' }], o: [{ k: 'box', t: 'INC D0', op: { op: 'inc', d: 'D0' } }] },
      { s: [{ k: 'p', a: 'X1', n: 'Giảm' }], o: [{ k: 'box', t: 'DEC D0', op: { op: 'dec', d: 'D0' } }] }
    ],
    il: { fx: 'LDP  X0\nINC  D0\nLDP  X1\nDEC  D0', xj: 'LDP  X0\nINC  D0\nLDP  X1\nDEC  D0' },
    sim: true, vao: [{ a: 'X0', n: 'Tăng' }, { a: 'X1', n: 'Giảm' }], xem: ['D0']
  },
  lq: ['add-sub', 'suon'], tu: ['tang', 'giam', 'cong 1', 'tru 1'], ma: ['INC', 'DEC', 'INCP', 'DECP']
},
{
  id: 'float', nhom: 'tinh', muc: 'nang-cao', nhan: 'khac', tb: ['vao'],
  ten: 'Số thực — số có phần lẻ (FLT, INT, phép tính E)',
  tom: 'Số nguyên không có phần lẻ (10 ÷ 3 = 3). Muốn tính chính xác (3,333…) thì đổi sang **số thực** bằng `FLT`, tính bằng lệnh có chữ **E**, rồi đổi lại số nguyên bằng `INT`.',
  fx: { lenh: 'DEDIV D10 E3 D20', cu: 'FLT · INT · DEADD / DESUB / DEMUL / DEDIV', ts: [['FLT D0 D10', 'Số nguyên D0 → số thực D10-D11'], ['DEDIV D10 E3 D20', 'Chia số thực (luôn 32 bit, viết kèm D)'], ['INT D20 D30', 'Số thực → số nguyên']], ghi: 'Hằng số thực viết dạng `E3`, `E1.5`.' },
  xj: { lenh: 'EDIV D10 K3 D20', cu: 'FLT · INT · EADD / ESUB / EMUL / EDIV', ts: [['FLT D0 D10', 'Số nguyên → số thực (2 ô)'], ['EDIV D10 K3 D20', 'Chia số thực; hằng K tự đổi sang số thực'], ['INT D20 D30', 'Số thực → số nguyên']] },
  khac: ['FX3U viết `DEDIV`, Xinje viết `EDIV` (không có chữ D đầu).', 'Xem số thực trong Free Monitor/Watch phải chọn kiểu hiển thị **float**, nếu không sẽ thấy số rất lạ.'],
  vidu: {
    tieu: 'Ví dụ: chia 10 cho 3 chính xác',
    ladder: { fx: [{ s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'FLT D0 D10' }, { k: 'box', t: 'DEDIV D10 E3 D20' }, { k: 'box', t: 'INT D20 D30' }] }], xj: [{ s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'box', t: 'FLT D0 D10' }, { k: 'box', t: 'EDIV D10 K3 D20' }, { k: 'box', t: 'INT D20 D30' }] }] },
    il: { fx: 'LD    M8000\nFLT   D0 D10        ; số nguyên → số thực\nDEDIV D10 E3 D20    ; chia số thực\nINT   D20 D30       ; về số nguyên', xj: 'LD    SM0\nFLT   D0 D10        ; số nguyên → số thực\nEDIV  D10 K3 D20    ; chia số thực\nINT   D20 D30       ; về số nguyên' },
    sim: false
  },
  lq: ['mul-div', 'analog'], tu: ['so thuc', 'float', 'thap phan', 'phan le'], ma: ['FLT', 'INT', 'EDIV', 'DEDIV', 'EADD', 'DEADD', 'EMUL', 'DEMUL']
},
{
  id: 'wand', nhom: 'tinh', muc: 'nang-cao', nhan: 'giong', tb: ['bientan'],
  ten: 'Phép logic theo bit (WAND, WOR, WXOR)',
  tom: 'Làm phép AND/OR/XOR trên từng bit của hai số. Hay dùng để **lọc** vài bit trong một từ trạng thái (giữ lại bit cần, xóa bit khác).',
  fx: { lenh: 'WAND D0 H00FF D10', cu: 'WAND / WOR / WXOR (S1) (S2) (D)', ts: [['H00FF', 'Mặt nạ: giữ 8 bit thấp']] },
  xj: { lenh: 'WAND D0 H00FF D10', cu: 'WAND / WOR / WXOR (S1) (S2) (D)', ts: [['H00FF', 'Mặt nạ: giữ 8 bit thấp']], ghi: 'Bản 32 bit: DWAND, DWOR.' },
  khac: 'Giống nhau. Chỉ cần một bit thì dùng `D0.5` cho gọn.',
  vidu: {
    tieu: 'Ví dụ: lấy 4 bit thấp',
    ladder: [{ s: [{ k: 'no', a: 'SM0', ta: { fx: 'M8000', xj: 'SM0' } }], o: [{ k: 'box', t: 'WAND D0 H000F D10' }] }],
    il: { fx: 'LD   M8000\nWAND D0 H000F D10', xj: 'LD   SM0\nWAND D0 H000F D10' },
    sim: false
  },
  lq: ['bit-trong-word'], tu: ['logic', 'mat na', 'mask', 'and bit'], ma: ['WAND', 'WOR', 'WXOR']
},
{
  id: 'group', nhom: 'luong', muc: 'co-ban', nhan: 'khac', tb: [],
  ten: 'Chia chương trình thành vùng (Program file ↔ GROUP)',
  tom: 'Chương trình dài cần chia ra từng phần cho dễ tìm. GX Works2 dùng **nhiều program file**. XDPPro dùng **một chương trình**, chia vùng bằng cặp `GROUP … GROUPE`.',
  fx: { lenh: 'Program Setting', cu: 'Nhiều program (POU), xếp thứ tự trong Program Setting', ts: [['MAIN, AUTO…', 'Mỗi program một trang ladder'], ['Program Setting', 'Chọn program nào chạy, theo thứ tự nào']] },
  xj: { lenh: 'GROUP · GROUPE', cu: 'GROUP … GROUPE (không tham số), đặt tên bằng Modify Instruction Comment', ts: [['GROUP', 'Mở vùng'], ['GROUPE', 'Đóng vùng'], ['Tên vùng', 'Chuột phải ô GROUP → Modify Instruction Comment (Ctrl+\\)']], ghi: 'Các vùng hiện trong cột Project → Code → Ladder, bấm tên là nhảy tới. GROUP không ảnh hưởng cách chạy.' },
  khac: ['Cả hai đều quét **từ trên xuống**: thứ tự vùng/program là thứ tự chạy.', 'Tên vùng XDPPro viết **không dấu** (có dấu sẽ thành dấu ?).'],
  vidu: {
    tieu: 'Ví dụ: chia vùng trong XDPPro',
    ladder: { xj: [{ c: 'GROUP ; 01-CHE_DO', s: [{ k: 'no', a: 'X0' }], o: [{ k: 'coil', a: 'M1' }] }, { c: 'GROUP ; 02-BANG_TAI', s: [{ k: 'no', a: 'M1' }], o: [{ k: 'coil', a: 'Y0' }] }] },
    il: { xj: 'GROUP            ; 01-CHE_DO\nLD   X0\nOUT  M1\nGROUPE\nGROUP            ; 02-BANG_TAI\nLD   M1\nOUT  Y0\nGROUPE' },
    sim: false,
    ghi: 'Hướng dẫn tạo GROUP từng bước có ảnh: tài liệu CHUYEN-TU-GX-WORKS2-SANG-XDPPRO.md mục 7.'
  },
  lq: ['call', 'mc'], tu: ['chia vung', 'trang', 'program file', 'pou', 'nhom', 'sap xep'], ma: ['GROUP', 'GROUPE']
},
{
  id: 'call', nhom: 'luong', muc: 'hay-dung', nhan: 'giong', tb: [],
  ten: 'Chương trình con (CALL, SRET, FEND)',
  tom: 'Tách một đoạn ra thành chương trình con có nhãn `P10`. Chương trình chính gọi `CALL P10` khi cần. Chương trình con đặt **sau `FEND`**, kết thúc bằng `SRET`.',
  fx: { lenh: 'CALL P10', cu: 'CALL Pn … FEND … Pn … SRET', ts: [['CALL P10', 'Gọi chương trình con P10'], ['FEND', 'Hết chương trình chính'], ['SRET', 'Quay về chỗ gọi']] },
  xj: { lenh: 'CALL P10', cu: 'CALL Pn … FEND … Pn … SRET', ts: [['CALL P10', 'Gọi chương trình con P10'], ['FEND', 'Hết chương trình chính'], ['SRET', 'Quay về chỗ gọi']] },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: gọi chương trình con báo lỗi',
    ladder: [{ s: [{ k: 'no', a: 'M0' }], o: [{ k: 'box', t: 'CALL P10' }] }, { s: [], o: [{ k: 'box', t: 'FEND' }] }, { c: 'P10 — chương trình con', s: [{ k: 'no', a: 'X7' }], o: [{ k: 'coil', a: 'Y7' }] }, { s: [], o: [{ k: 'box', t: 'SRET' }] }],
    il: { fx: 'LD   M0\nCALL P10\nFEND\nP10\nLD   X7\nOUT  Y7\nSRET', xj: 'LD   M0\nCALL P10\nFEND\nP10\nLD   X7\nOUT  Y7\nSRET' },
    sim: false
  },
  loi: ['Chương trình con **không được gọi** thì các cuộn `OUT` bên trong giữ nguyên trạng thái cũ, không tự tắt.', 'Đặt chương trình con trước FEND: báo lỗi.'],
  lq: ['group', 'cj', 'for'], tu: ['chuong trinh con', 'subroutine', 'goi'], ma: ['CALL', 'SRET', 'FEND']
},
{
  id: 'cj', nhom: 'luong', muc: 'nang-cao', nhan: 'giong', tb: [],
  ten: 'Nhảy qua một đoạn (CJ)',
  tom: '`CJ P0` nhảy tới nhãn `P0`, bỏ qua các dòng ở giữa.',
  fx: { lenh: 'CJ P0', cu: 'CJ Pn … Pn', ts: [['P0', 'Nhãn đích']] },
  xj: { lenh: 'CJ P0', cu: 'CJ Pn … Pn', ts: [['P0', 'Nhãn đích']] },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: bỏ qua đoạn chạy tay khi ở chế độ tự động',
    ladder: [{ s: [{ k: 'no', a: 'M1', n: 'Tự động' }], o: [{ k: 'box', t: 'CJ P0' }] }, { s: [{ k: 'no', a: 'X2' }], o: [{ k: 'coil', a: 'Y2' }] }, { c: 'P0', s: [{ k: 'no', a: 'X0' }], o: [{ k: 'coil', a: 'Y0' }] }],
    il: { fx: 'LD   M1\nCJ   P0       ; tự động thì bỏ qua\nLD   X2\nOUT  Y2\nP0\nLD   X0\nOUT  Y0', xj: 'LD   M1\nCJ   P0       ; tự động thì bỏ qua\nLD   X2\nOUT  Y2\nP0\nLD   X0\nOUT  Y0' },
    sim: false
  },
  loi: ['Cuộn dây trong đoạn bị nhảy qua **giữ nguyên** trạng thái (Y2 đang ON sẽ ON mãi).'],
  lq: ['call', 'mc'], tu: ['nhay', 'jump', 'bo qua'], ma: ['CJ']
},
{
  id: 'for', nhom: 'luong', muc: 'nang-cao', nhan: 'giong', tb: [],
  ten: 'Vòng lặp (FOR, NEXT)',
  tom: 'Lặp đoạn giữa `FOR` và `NEXT` nhiều lần **trong cùng một vòng quét**. Hay dùng với chỉ số gián tiếp để xử lý bảng dữ liệu.',
  fx: { lenh: 'FOR K5 · NEXT', cu: 'FOR (số lần) … NEXT', ts: [['K5', 'Lặp 5 lần']], ghi: 'Chỉ số gián tiếp FX3U: `D0Z0` (thanh ghi Z, V).' },
  xj: { lenh: 'FOR K5 · NEXT', cu: 'FOR (số lần) … NEXT', ts: [['K5', 'Lặp 5 lần']], ghi: 'Chỉ số gián tiếp Xinje: `D0[D100]` = ô D(0 + D100).' },
  khac: ['Lệnh lặp giống nhau.', 'Cách ghi **chỉ số gián tiếp** khác: FX3U `D0Z0`, Xinje `D0[D100]`.'],
  vidu: {
    tieu: 'Ví dụ: cộng 5 ô D100–D104',
    ladder: { fx: [{ s: [{ k: 'no', a: 'M8000' }], o: [{ k: 'box', t: 'MOV K0 Z0' }, { k: 'box', t: 'MOV K0 D0' }] }, { s: [], o: [{ k: 'box', t: 'FOR K5' }] }, { s: [], o: [{ k: 'box', t: 'ADD D0 D100Z0 D0' }, { k: 'box', t: 'INC Z0' }] }, { s: [], o: [{ k: 'box', t: 'NEXT' }] }], xj: [{ s: [{ k: 'no', a: 'SM0' }], o: [{ k: 'box', t: 'MOV K0 D50' }, { k: 'box', t: 'MOV K0 D0' }] }, { s: [], o: [{ k: 'box', t: 'FOR K5' }] }, { s: [], o: [{ k: 'box', t: 'ADD D0 D100[D50] D0' }, { k: 'box', t: 'INC D50' }] }, { s: [], o: [{ k: 'box', t: 'NEXT' }] }] },
    il: { fx: 'LD   M8000\nMOV  K0 Z0\nMOV  K0 D0\nFOR  K5\nLD   M8000\nADD  D0 D100Z0 D0   ; cộng ô D(100+Z0)\nINC  Z0\nNEXT', xj: 'LD   SM0\nMOV  K0 D50\nMOV  K0 D0\nFOR  K5\nLD   SM0\nADD  D0 D100[D50] D0 ; cộng ô D(100+D50)\nINC  D50\nNEXT' },
    sim: false
  },
  loi: ['Lặp quá nhiều lần làm vòng quét chậm, PLC có thể báo lỗi quá thời gian (watchdog).'],
  lq: ['cj', 'bmov'], tu: ['lap', 'loop', 'vong lap', 'chi so', 'gian tiep', 'index'], ma: ['FOR', 'NEXT', 'Z0']
},
{
  id: 'stl', nhom: 'luong', muc: 'nang-cao', nhan: 'khac', tb: ['ra', 'servo'],
  ten: 'Lập trình theo bước STL',
  tom: 'Mỗi bước là một "trạng thái" S. Chỉ bước đang ON mới chạy. Xong bước thì `SET` bước kế tiếp, bước cũ tự tắt.',
  fx: { lenh: 'STL S20 … RET', cu: 'STL Sn … (SET bước sau) … RET (một lần, cuối cùng)', ts: [['S0–S9', 'Bước khởi đầu'], ['S20…', 'Bước thường'], ['RET', 'Kết thúc **cả khối** STL']] },
  xj: { lenh: 'STL S20 … STLE', cu: 'STL Sn … (SET bước sau) … STLE (mỗi bước)', ts: [['STL S20', 'Mở bước S20'], ['STLE', 'Đóng bước (**mỗi bước một STLE**)']], ghi: 'Manual Xinje 4-3-3.' },
  khac: ['FX3U: nhiều bước STL rồi **một `RET`** ở cuối. Xinje: **mỗi bước** đóng bằng `STLE`.', 'Cách đơn giản hơn, giống nhau ở cả hai hãng: dùng **một thanh ghi D làm số bước** (xem lệnh "Chu trình theo số bước").'],
  vidu: {
    tieu: 'Ví dụ: xi lanh đẩy ra, chờ tới, rút về',
    ladder: { fx: [{ c: 'STL S20 (bước đẩy)', s: [], o: [{ k: 'coil', a: 'Y1', n: 'Van đẩy' }] }, { s: [{ k: 'no', a: 'X6', n: 'Tới cuối' }], o: [{ k: 'set', a: 'S21' }] }, { c: 'STL S21 (bước rút)', s: [{ k: 'no', a: 'X5', n: 'Về gốc' }], o: [{ k: 'set', a: 'S0' }] }, { s: [], o: [{ k: 'box', t: 'RET' }] }], xj: [{ c: 'STL S20 (bước đẩy)', s: [], o: [{ k: 'coil', a: 'Y1', n: 'Van đẩy' }] }, { s: [{ k: 'no', a: 'X6', n: 'Tới cuối' }], o: [{ k: 'set', a: 'S21' }] }, { s: [], o: [{ k: 'box', t: 'STLE' }] }, { c: 'STL S21 (bước rút)', s: [{ k: 'no', a: 'X5', n: 'Về gốc' }], o: [{ k: 'set', a: 'S0' }] }, { s: [], o: [{ k: 'box', t: 'STLE' }] }] },
    il: { fx: 'STL  S20      ; bước đẩy\nOUT  Y1\nLD   X6\nSET  S21\nSTL  S21      ; bước rút\nLD   X5\nSET  S0\nRET           ; một RET cho cả khối', xj: 'STL  S20      ; bước đẩy\nOUT  Y1\nLD   X6\nSET  S21\nSTLE          ; đóng bước S20\nSTL  S21      ; bước rút\nLD   X5\nSET  S0\nSTLE          ; đóng bước S21' },
    sim: false
  },
  loi: ['Xinje: quên `STLE` ở một bước → báo lỗi biên dịch.', 'Chép khối STL từ GX Works2 sang: phải thêm STLE sau từng bước và bỏ RET.'],
  lq: ['buoc-d', 'zrst'], tu: ['buoc', 'trang thai', 'sfc', 'step', 'tuan tu', 'xi lanh'], ma: ['STL', 'RET', 'STLE']
},
{
  id: 'buoc-d', nhom: 'luong', muc: 'hay-dung', nhan: 'giong', tb: ['ra', 'servo'],
  ten: 'Chu trình theo số bước (D làm số bước)',
  tom: 'Dùng một thanh ghi (ví dụ D2000) làm **số bước**. Mỗi dòng chỉ chạy khi số bước bằng đúng bước của nó. Xong việc thì `MOV` số bước kế tiếp. Cách này **viết giống hệt nhau ở hai hãng**.',
  fx: { lenh: 'LD= D2000 K1', cu: 'LD= (thanh ghi bước) K(số bước) … MOV K(bước sau) (thanh ghi bước)', ts: [['D2000', 'Thanh ghi số bước'], ['LD= D2000 K1', 'Đang ở bước 1'], ['MOV K2 D2000', 'Chuyển sang bước 2']] },
  xj: { lenh: 'LD= D2000 K1', cu: 'LD= (thanh ghi bước) K(số bước) … MOV K(bước sau) (thanh ghi bước)', ts: [['D2000', 'Thanh ghi số bước'], ['LD= D2000 K1', 'Đang ở bước 1'], ['MOV K2 D2000', 'Chuyển sang bước 2']] },
  khac: 'Giống nhau, chỉ khác cú pháp timer. Đây là cách máy chiết rót dùng.',
  vidu: {
    tieu: 'Ví dụ: chu trình 2 bước, bấm X0 để chạy',
    tinh: 'Bước 0: chờ nhấn X0. Bước 1: bật Y0 trong 2 s. Bước 2: bật Y1 trong 2 s rồi quay về bước 0.',
    ladder: [
      { c: 'Bước 0: chờ Start', s: [{ k: 'cmp', op: '=', a: 'D0', b: 'K0' }, { k: 'p', a: 'X0', n: 'Start' }], o: [{ k: 'box', t: 'MOV K1 D0', op: { op: 'mov', s: 'K1', d: 'D0' } }] },
      { c: 'Bước 1: Y0 chạy 2 s', s: [{ k: 'cmp', op: '=', a: 'D0', b: 'K1' }], o: [{ k: 'coil', a: 'Y0' }, { k: 'box', t: { fx: 'OUT T0 K20', xj: 'TMR T0 K20 K100' }, op: { op: 'tmr', a: 'T0', pre: 'K20', unit: 100 } }] },
      { s: [{ k: 'cmp', op: '=', a: 'D0', b: 'K1' }, { k: 'no', a: 'T0' }], o: [{ k: 'box', t: 'MOV K2 D0', op: { op: 'mov', s: 'K2', d: 'D0' } }] },
      { c: 'Bước 2: Y1 chạy 2 s rồi về 0', s: [{ k: 'cmp', op: '=', a: 'D0', b: 'K2' }], o: [{ k: 'coil', a: 'Y1' }, { k: 'box', t: { fx: 'OUT T1 K20', xj: 'TMR T1 K20 K100' }, op: { op: 'tmr', a: 'T1', pre: 'K20', unit: 100 } }] },
      { s: [{ k: 'cmp', op: '=', a: 'D0', b: 'K2' }, { k: 'no', a: 'T1' }], o: [{ k: 'box', t: 'MOV K0 D0', op: { op: 'mov', s: 'K0', d: 'D0' } }] }
    ],
    il: {
      fx: 'LD=  D0 K0      ; bước 0\nANDP X0         ; nhấn Start\nMOV  K1 D0\nLD=  D0 K1      ; bước 1\nOUT  Y0\nOUT  T0 K20\nLD=  D0 K1\nAND  T0\nMOV  K2 D0\nLD=  D0 K2      ; bước 2\nOUT  Y1\nOUT  T1 K20\nLD=  D0 K2\nAND  T1\nMOV  K0 D0',
      xj: 'LD=  D0 K0      ; bước 0\nANDP X0         ; nhấn Start\nMOV  K1 D0\nLD=  D0 K1      ; bước 1\nOUT  Y0\nTMR  T0 K20 K100\nLD=  D0 K1\nAND  T0\nMOV  K2 D0\nLD=  D0 K2      ; bước 2\nOUT  Y1\nTMR  T1 K20 K100\nLD=  D0 K2\nAND  T1\nMOV  K0 D0'
    },
    sim: true, vao: [{ a: 'X0', n: 'Start' }], xem: ['D0', 'Y0', 'Y1', 'TD0', 'TD1']
  },
  loi: ['Cùng một Y bật ở nhiều bước bằng `OUT`: lỗi trùng cuộn dây. Gộp lại một dòng: `LD= D0 K1 / OR= D0 K3 / OUT Y0`, hoặc dùng SET/RST.', 'Thoát chế độ tự động giữa chừng: nhớ **đưa số bước về 0 và tắt các ngõ ra** đã SET.'],
  lq: ['stl', 'ss16', 'tmr'], tu: ['chu trinh', 'buoc', 'tuan tu', 'trinh tu', 'sequence', 'tu dong', 'xi lanh'], ma: ['LD=', 'MOV']
}
);
