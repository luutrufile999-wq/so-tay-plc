/* Nhóm: tiếp điểm, cuộn dây, sườn */
SOTAY.lenh.push(
{
  id: 'ld-out', nhom: 'co-ban', muc: 'co-ban', nhan: 'giong', tb: ['vao', 'ra'],
  ten: 'Tiếp điểm & cuộn dây (LD, LDI, OUT)',
  tom: 'Tiếp điểm là "công tắc" trong chương trình, cuộn dây là "bóng đèn". Tiếp điểm đóng thì dòng điện chạy tới cuộn dây và cuộn dây bật.',
  hieu: 'Mỗi dòng ladder đọc từ trái sang phải, giống một mạch điện: thanh nguồn bên trái → các tiếp điểm → cuộn dây bên phải. `LD` mở đầu dòng bằng tiếp điểm **thường mở** (có tín hiệu mới đóng). `LDI` mở đầu bằng tiếp điểm **thường đóng** (có tín hiệu thì mở ra). `OUT` là cuộn dây: dòng điện tới thì ON, mất thì OFF.',
  fx: { lenh: 'LD X0 · OUT Y0', cu: 'LD (bit) · LDI (bit) · OUT (bit)', ts: [['LD X0', 'Tiếp điểm thường mở của X0'], ['LDI X1', 'Tiếp điểm thường đóng của X1'], ['OUT Y0', 'Cuộn dây Y0']], ghi: 'Phím tắt GX Works2: F5 tiếp điểm thường mở, F6 thường đóng, F7 cuộn dây.' },
  xj: { lenh: 'LD X0 · OUT Y0', cu: 'LD (bit) · LDI (bit) · OUT (bit)', ts: [['LD X0', 'Tiếp điểm thường mở của X0'], ['LDI X1', 'Tiếp điểm thường đóng của X1'], ['OUT Y0', 'Cuộn dây Y0']], ghi: 'Phím tắt XDPPro cũng là F5, F6, F7. Bấm đúp vào ô rồi gõ lệnh cũng được.' },
  khac: 'Hai hãng viết **giống hệt nhau**. X/Y của cả hai hãng đều đánh số **bát phân**: X0…X7 rồi tới X10, không có X8, X9.',
  vidu: {
    tieu: 'Ví dụ: nhấn nút sáng đèn, mở cửa báo động',
    tinh: 'Dòng 1: giữ nút X0 thì đèn Y0 sáng, thả ra thì tắt. Dòng 2: công tắc cửa X1 bình thường ON (cửa đóng). Cửa mở thì X1 OFF, tiếp điểm thường đóng đóng lại và còi Y1 kêu.',
    ladder: [
      { s: [{ k: 'no', a: 'X0', n: 'Nút nhấn' }], o: [{ k: 'coil', a: 'Y0', n: 'Đèn' }] },
      { s: [{ k: 'nc', a: 'X1', n: 'Cửa đóng' }], o: [{ k: 'coil', a: 'Y1', n: 'Còi' }] }
    ],
    il: { fx: 'LD   X0      ; nút nhấn\nOUT  Y0      ; đèn\nLDI  X1      ; cửa (thường đóng)\nOUT  Y1      ; còi', xj: 'LD   X0      ; nút nhấn\nOUT  Y0      ; đèn\nLDI  X1      ; cửa (thường đóng)\nOUT  Y1      ; còi' },
    sim: true, vao: [{ a: 'X0', n: 'Nút nhấn' }, { a: 'X1', n: 'Công tắc cửa', kieu: 'gat' }], dau: { X1: true }, xem: ['Y0', 'Y1']
  },
  loi: ['Gõ `X8`, `X9`, `Y18` bị báo lỗi: địa chỉ bát phân, sau X7 là X10.', 'Viết `OUT Y0` ở hai dòng khác nhau: chỉ dòng **viết sau cùng** có tác dụng (lỗi trùng cuộn dây). Gộp điều kiện vào một dòng.'],
  lq: ['and-or', 'set-rst', 'suon'], tu: ['tiep diem', 'cuon day', 'thuong mo', 'thuong dong', 'contact', 'coil', 'bat den'], ma: ['LD', 'LDI', 'OUT']
},
{
  id: 'and-or', nhom: 'co-ban', muc: 'co-ban', nhan: 'giong', tb: ['vao', 'ra'],
  ten: 'Nối tiếp, song song & mạch tự giữ (AND, ANI, OR, ORI)',
  tom: 'Nối tiếp = điều kiện **VÀ** (phải đủ cả hai). Song song = điều kiện **HOẶC** (một trong hai là được). Mạch tự giữ dùng song song để động cơ chạy tiếp khi đã thả nút.',
  fx: { lenh: 'LD X0 · OR Y0 · ANI X1 · OUT Y0', cu: 'AND/ANI (nối tiếp) · OR/ORI (song song)', ts: [['AND', 'Nối tiếp tiếp điểm thường mở'], ['ANI', 'Nối tiếp tiếp điểm thường đóng'], ['OR', 'Song song tiếp điểm thường mở'], ['ORI', 'Song song tiếp điểm thường đóng']] },
  xj: { lenh: 'LD X0 · OR Y0 · ANI X1 · OUT Y0', cu: 'AND/ANI (nối tiếp) · OR/ORI (song song)', ts: [['AND', 'Nối tiếp tiếp điểm thường mở'], ['ANI', 'Nối tiếp tiếp điểm thường đóng'], ['OR', 'Song song tiếp điểm thường mở'], ['ORI', 'Song song tiếp điểm thường đóng']] },
  khac: 'Giống hệt nhau ở cả hai hãng.',
  vidu: {
    tieu: 'Ví dụ: Start/Stop động cơ (mạch tự giữ)',
    tinh: 'Nhấn Start X0: Y0 bật, tiếp điểm Y0 song song với X0 "giữ" lại nên thả tay vẫn chạy. Nhấn Stop X1: tiếp điểm thường đóng mở ra, Y0 tắt.',
    ladder: [
      { s: [{ k: 'par', b: [[{ k: 'no', a: 'X0', n: 'Start' }], [{ k: 'no', a: 'Y0', n: 'Tự giữ' }]] }, { k: 'nc', a: 'X1', n: 'Stop' }], o: [{ k: 'coil', a: 'Y0', n: 'Động cơ' }] }
    ],
    il: { fx: 'LD   X0      ; Start\nOR   Y0      ; tự giữ\nANI  X1      ; Stop\nOUT  Y0      ; động cơ', xj: 'LD   X0      ; Start\nOR   Y0      ; tự giữ\nANI  X1      ; Stop\nOUT  Y0      ; động cơ' },
    sim: true, vao: [{ a: 'X0', n: 'Start' }, { a: 'X1', n: 'Stop' }], xem: ['Y0'],
    ghi: 'Ngoài thực tế nút Stop nên là **thường đóng** (đứt dây thì máy dừng). Khi đó chương trình dùng `AND X1` thay cho `ANI X1`.'
  },
  loi: ['Quên tiếp điểm tự giữ: thả nút Start là động cơ dừng.', 'Đặt Stop song song thay vì nối tiếp: nhấn Stop không dừng được.'],
  lq: ['ld-out', 'set-rst', 'anb-orb'], tu: ['tu giu', 'start stop', 'va', 'hoac', 'noi tiep', 'song song', 'chay dung dong co'], ma: ['AND', 'ANI', 'OR', 'ORI']
},
{
  id: 'set-rst', nhom: 'co-ban', muc: 'co-ban', nhan: 'giong', tb: ['ra', 'vao', 'hmi'],
  ten: 'Bật giữ & tắt (SET, RST)',
  tom: '`SET` bật lên và **giữ nguyên** dù điều kiện đã mất. Chỉ `RST` mới tắt được. `RST` còn dùng để xóa timer, counter, thanh ghi về 0.',
  fx: { lenh: 'SET Y0 · RST Y0', cu: 'SET (bit) · RST (bit / T / C / D)', ts: [['SET Y0', 'Bật Y0 và giữ'], ['RST Y0', 'Tắt Y0'], ['RST C0', 'Xóa counter C0 về 0'], ['RST T250', 'Xóa timer cộng dồn']] },
  xj: { lenh: 'SET Y0 · RST Y0', cu: 'SET (bit) · RST (bit / T / C / D)', ts: [['SET Y0', 'Bật Y0 và giữ'], ['RST Y0', 'Tắt Y0'], ['RST C0', 'Xóa counter C0 về 0'], ['RST HT0', 'Xóa timer cộng dồn']], ghi: 'Phím tắt XDPPro: **Shift+F7** là SET, **Shift+F8** là RST.' },
  khac: 'Giống nhau. Chỉ khác phím tắt: trong XDPPro **Shift+F7 / Shift+F8** là SET / RST (không phải sườn lên/xuống).',
  vidu: {
    tieu: 'Ví dụ: đèn báo lỗi nhớ lại cho tới khi Reset',
    tinh: 'Rơ-le nhiệt X2 báo quá tải một chút rồi hết, nhưng đèn lỗi Y5 vẫn sáng để thợ biết. Nhấn Reset X3 mới tắt.',
    ladder: [
      { s: [{ k: 'no', a: 'X2', n: 'Quá tải' }], o: [{ k: 'set', a: 'Y5', n: 'Đèn lỗi' }] },
      { s: [{ k: 'no', a: 'X3', n: 'Reset' }], o: [{ k: 'rst', a: 'Y5' }] }
    ],
    il: { fx: 'LD   X2      ; quá tải\nSET  Y5      ; bật và giữ đèn lỗi\nLD   X3      ; nút Reset\nRST  Y5      ; tắt đèn lỗi', xj: 'LD   X2      ; quá tải\nSET  Y5      ; bật và giữ đèn lỗi\nLD   X3      ; nút Reset\nRST  Y5      ; tắt đèn lỗi' },
    sim: true, vao: [{ a: 'X2', n: 'Quá tải' }, { a: 'X3', n: 'Reset' }], xem: ['Y5']
  },
  loi: ['SET ở nhiều chỗ mà quên RST: thiết bị bật mãi không tắt.', 'SET và RST cùng ON trong một vòng quét: lệnh **viết sau** thắng. Đặt RST sau SET nếu muốn ưu tiên dừng.'],
  lq: ['ld-out', 'and-or', 'zrst'], tu: ['bat giu', 'nho', 'chot', 'latch', 'reset', 'xoa', 'van xi lanh', 'den bao loi'], ma: ['SET', 'RST']
},
{
  id: 'suon', nhom: 'co-ban', muc: 'co-ban', nhan: 'giong', tb: ['vao'],
  ten: 'Tiếp điểm sườn lên / xuống (LDP, LDF)',
  tom: 'Tiếp điểm sườn chỉ đóng **đúng một vòng quét** (khoảng 1 ms) lúc tín hiệu vừa bật (sườn lên) hoặc vừa tắt (sườn xuống). Dùng khi muốn nhấn nút **một lần chỉ làm một lần**.',
  hieu: 'PLC quét chương trình hàng trăm lần mỗi giây. Giữ nút 0,5 giây với tiếp điểm thường thì lệnh phía sau chạy hàng trăm lần. Tiếp điểm sườn chỉ cho chạy đúng 1 lần.',
  fx: { lenh: 'LDP X0', cu: 'LDP / LDF / ANDP / ANDF / ORP / ORF (bit)', ts: [['LDP X0', 'Đóng 1 vòng quét khi X0 vừa OFF→ON'], ['LDF X0', 'Đóng 1 vòng quét khi X0 vừa ON→OFF']], ghi: 'GX Works2: Shift+F7 / Shift+F8 là tiếp điểm sườn lên / xuống.' },
  xj: { lenh: 'LDP X0', cu: 'LDP / LDF / ANDP / ANDF / ORP / ORF (bit)', ts: [['LDP X0', 'Đóng 1 vòng quét khi X0 vừa OFF→ON'], ['LDF X0', 'Đóng 1 vòng quét khi X0 vừa ON→OFF']], ghi: 'XDPPro: **Shift+F5 / Shift+F6** là sườn lên / xuống.' },
  khac: 'Lệnh giống nhau. **Phím tắt khác:** GX Works2 dùng Shift+F7/F8, XDPPro dùng Shift+F5/F6 (Shift+F7/F8 của XDPPro là SET/RST).',
  vidu: {
    tieu: 'Ví dụ: so sánh LDP với LD khi cộng số',
    tinh: 'Giữ nút X0 vài giây rồi thả. D0 (dùng LDP) chỉ tăng 1. D1 (dùng LD thường) tăng liên tục suốt lúc giữ.',
    ladder: [
      { c: 'Đúng: sườn lên', s: [{ k: 'p', a: 'X0', n: 'Nút' }], o: [{ k: 'box', t: 'INC D0', op: { op: 'inc', d: 'D0' } }] },
      { c: 'Sai: tiếp điểm thường', s: [{ k: 'no', a: 'X0', n: 'Nút' }], o: [{ k: 'box', t: 'INC D1', op: { op: 'inc', d: 'D1' } }] }
    ],
    il: { fx: 'LDP  X0      ; sườn lên\nINC  D0      ; +1 một lần\nLD   X0\nINC  D1      ; +1 mỗi vòng quét!', xj: 'LDP  X0      ; sườn lên\nINC  D0      ; +1 một lần\nLD   X0\nINC  D1      ; +1 mỗi vòng quét!' },
    sim: true, vao: [{ a: 'X0', n: 'Nút' }], xem: ['D0', 'D1'],
    ghi: 'Mô phỏng quét 20 lần/giây. PLC thật quét nhanh hơn nhiều, D1 sẽ tăng còn nhanh hơn.'
  },
  loi: ['Dùng `LD` trước `INC`, `ADD`, `MOV`, `ALT`, lệnh xung: số nhảy vọt hoặc lệnh chạy lặp.', 'XDPPro: nhấn Shift+F7 để tạo sườn lên theo thói quen GX Works2, lại ra SET.'],
  lq: ['pls', 'alt', 'inc-dec', 'chay-1-lan'], tu: ['suon len', 'suon xuong', 'xung', 'mot lan', 'edge', 'rising', 'nhan mot lan'], ma: ['LDP', 'LDF', 'ANDP', 'ANDF', 'ORP', 'ORF']
},
{
  id: 'pls', nhom: 'co-ban', muc: 'hay-dung', nhan: 'giong', tb: ['vao'],
  ten: 'Cuộn dây tạo xung (PLS, PLF)',
  tom: '`PLS M0` bật M0 đúng **1 vòng quét** khi điều kiện vừa ON. `PLF` làm tương tự khi điều kiện vừa OFF. Dùng M0 đó ở nhiều chỗ khác.',
  fx: { lenh: 'PLS M0', cu: 'PLS (bit) · PLF (bit)', ts: [['PLS M0', 'M0 ON 1 vòng quét ở sườn lên'], ['PLF M0', 'M0 ON 1 vòng quét ở sườn xuống']] },
  xj: { lenh: 'PLS M0', cu: 'PLS (bit) · PLF (bit)', ts: [['PLS M0', 'M0 ON 1 vòng quét ở sườn lên'], ['PLF M0', 'M0 ON 1 vòng quét ở sườn xuống']] },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: một xung dùng cho hai việc',
    tinh: 'Nhấn X0: M0 bật đúng một vòng quét. M0 vừa cộng 1 sản phẩm vào D0, vừa cộng 5 vào tổng khối lượng D2.',
    ladder: [
      { s: [{ k: 'no', a: 'X0', n: 'Cảm biến' }], o: [{ k: 'box', t: 'PLS M0', op: { op: 'pls', a: 'M0' } }] },
      { s: [{ k: 'no', a: 'M0' }], o: [{ k: 'box', t: 'INC D0', op: { op: 'inc', d: 'D0' } }, { k: 'box', t: 'ADD D2 K5 D2', op: { op: 'add', a: 'D2', b: 'K5', d: 'D2' } }] }
    ],
    il: { fx: 'LD   X0\nPLS  M0      ; xung 1 vòng quét\nLD   M0\nINC  D0      ; đếm sản phẩm\nLD   M0\nADD  D2 K5 D2  ; cộng khối lượng', xj: 'LD   X0\nPLS  M0      ; xung 1 vòng quét\nLD   M0\nINC  D0      ; đếm sản phẩm\nLD   M0\nADD  D2 K5 D2  ; cộng khối lượng' },
    sim: true, vao: [{ a: 'X0', n: 'Cảm biến' }], xem: ['M0', 'D0', 'D2']
  },
  loi: ['Dùng M0 ở **phía trên** dòng PLS: vòng quét đó M0 chưa bật, phải sang vòng sau mới thấy (thường vô hại, nhưng nên đặt PLS trước).'],
  lq: ['suon', 'alt'], tu: ['xung', 'mot vong quet', 'pulse'], ma: ['PLS', 'PLF']
},
{
  id: 'alt', nhom: 'co-ban', muc: 'hay-dung', nhan: 'giong', tb: ['vao', 'ra'],
  ten: 'Đảo trạng thái — một nút bật/tắt (ALT)',
  tom: 'Mỗi lần kích, `ALT` đảo bit: đang OFF thành ON, đang ON thành OFF. Dùng một nút nhấn để vừa bật vừa tắt.',
  fx: { lenh: 'LDP X0 · ALT Y0', cu: 'ALT (bit) · ALTP (bit)', ts: [['ALT Y0', 'Đảo Y0 mỗi vòng quét khi điều kiện ON'], ['ALTP Y0', 'Bản chạy 1 lần ở sườn lên']], ghi: 'Hay viết `LD X0` + `ALTP Y0`, hoặc `LDP X0` + `ALT Y0`.' },
  xj: { lenh: 'LDP X0 · ALT Y0', cu: 'ALT (bit)', ts: [['ALT Y0', 'Đảo Y0. Điều kiện ON liên tục thì đảo **mỗi vòng quét**']], ghi: 'Manual Xinje mục 3-11: phải kích bằng sườn (`LDP`).' },
  khac: 'Giống nhau. Cả hai hãng đều phải **kích bằng sườn**: dùng `LDP` phía trước (FX3U có thêm `ALTP`).',
  vidu: {
    tieu: 'Ví dụ: một nút bật/tắt đèn tủ điện',
    tinh: 'Nhấn X0 lần 1: đèn sáng. Nhấn lần 2: đèn tắt.',
    ladder: [{ s: [{ k: 'p', a: 'X0', n: 'Nút' }], o: [{ k: 'box', t: 'ALT Y0', op: { op: 'alt', a: 'Y0' } }] }],
    il: { fx: 'LDP  X0      ; sườn lên\nALT  Y0      ; đảo đèn', xj: 'LDP  X0      ; sườn lên\nALT  Y0      ; đảo đèn' },
    sim: true, vao: [{ a: 'X0', n: 'Nút' }], xem: ['Y0']
  },
  loi: ['Dùng `LD X0` thường: giữ nút thì đèn nhấp nháy liên tục, thả tay ra ngẫu nhiên sáng hoặc tắt.'],
  lq: ['suon', 'set-rst'], tu: ['dao', 'bat tat', 'mot nut', 'toggle', 'flip flop'], ma: ['ALT', 'ALTP']
},
{
  id: 'anb-orb', nhom: 'co-ban', muc: 'nang-cao', nhan: 'giong', tb: [],
  ten: 'Nối khối mạch (ANB, ORB)',
  tom: 'Khi vẽ ladder có nhánh phức tạp, phần mềm tự sinh `ANB` (nối tiếp hai khối) và `ORB` (song song hai khối) trong dạng lệnh. Vẽ ladder thì không cần gõ tay.',
  fx: { lenh: 'ANB · ORB', cu: 'ANB · ORB (không có tham số)', ts: [['ANB', 'Nối tiếp khối vừa viết với khối trước'], ['ORB', 'Song song khối vừa viết với khối trước']] },
  xj: { lenh: 'ANB · ORB', cu: 'ANB · ORB (không có tham số)', ts: [['ANB', 'Nối tiếp hai khối'], ['ORB', 'Song song hai khối']] },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: (X0 hoặc X1) và (X2 hoặc X3)',
    ladder: [{ s: [{ k: 'par', b: [[{ k: 'no', a: 'X0' }], [{ k: 'no', a: 'X1' }]] }, { k: 'par', b: [[{ k: 'no', a: 'X2' }], [{ k: 'no', a: 'X3' }]] }], o: [{ k: 'coil', a: 'Y0' }] }],
    il: { fx: 'LD   X0\nOR   X1      ; khối 1\nLD   X2\nOR   X3      ; khối 2\nANB          ; nối tiếp khối 1 và 2\nOUT  Y0', xj: 'LD   X0\nOR   X1      ; khối 1\nLD   X2\nOR   X3      ; khối 2\nANB          ; nối tiếp khối 1 và 2\nOUT  Y0' },
    sim: true, vao: [{ a: 'X0', n: '', kieu: 'gat' }, { a: 'X1', n: '', kieu: 'gat' }, { a: 'X2', n: '', kieu: 'gat' }, { a: 'X3', n: '', kieu: 'gat' }], xem: ['Y0']
  },
  lq: ['and-or', 'mps'], tu: ['khoi', 'nhanh'], ma: ['ANB', 'ORB']
},
{
  id: 'mps', nhom: 'co-ban', muc: 'hay-dung', nhan: 'chi-fx', tb: ['ra'],
  ten: 'Nhánh nhiều ngõ ra (MPS, MRD, MPP)',
  tom: 'Một điều kiện chung rẽ ra nhiều nhánh, mỗi nhánh thêm điều kiện riêng. FX3U dùng `MPS/MRD/MPP` (ngăn xếp). **Xinje không có các lệnh này**: viết mỗi nhánh thành một dòng riêng.',
  fx: { lenh: 'MPS · MRD · MPP', cu: 'MPS (cất) · MRD (đọc lại) · MPP (lấy ra lần cuối)', ts: [['MPS', 'Cất kết quả điều kiện chung'], ['MRD', 'Đọc lại cho nhánh giữa'], ['MPP', 'Đọc lại cho nhánh cuối và xóa']], ghi: 'Vẽ ladder có nhánh thì GX Works2 tự sinh các lệnh này.' },
  xj: null,
  khong_xj: 'Không có MPS/MRD/MPP (manual lệnh XD/XL không có). **Cách viết:** tách thành nhiều dòng, mỗi dòng **lặp lại điều kiện chung**. Nghĩa giống hệt.',
  khac: ['Chép đoạn IL có `MPS` từ GX Works2 sang XDPPro sẽ báo lỗi. Viết lại thành nhiều dòng như ví dụ.', 'Lợi ích phụ: mỗi dòng đọc độc lập, dễ hiểu hơn.'],
  vidu: {
    tieu: 'Ví dụ: chế độ tay, hai nút JOG',
    tinh: 'Khi không ở chế độ tự động (M1 OFF): nhấn X2 thì Y2 chạy thuận, nhấn X3 thì Y3 chạy nghịch.',
    ladder: [
      { s: [{ k: 'nc', a: 'M1', n: 'Tự động' }, { k: 'no', a: 'X2', n: 'JOG +' }], o: [{ k: 'coil', a: 'Y2', n: 'Thuận' }] },
      { s: [{ k: 'nc', a: 'M1', n: 'Tự động' }, { k: 'no', a: 'X3', n: 'JOG −' }], o: [{ k: 'coil', a: 'Y3', n: 'Nghịch' }] }
    ],
    il: { fx: 'LDI  M1      ; không ở tự động\nMPS          ; cất điều kiện chung\nAND  X2\nOUT  Y2      ; thuận\nMPP          ; lấy lại điều kiện chung\nAND  X3\nOUT  Y3      ; nghịch', xj: 'LDI  M1      ; lặp lại điều kiện chung\nAND  X2\nOUT  Y2      ; thuận\nLDI  M1      ; lặp lại điều kiện chung\nAND  X3\nOUT  Y3      ; nghịch' },
    sim: true, vao: [{ a: 'M1', n: 'Tự động', kieu: 'gat' }, { a: 'X2', n: 'JOG +' }, { a: 'X3', n: 'JOG −' }], xem: ['Y2', 'Y3'],
    ghi: 'Hình vẽ ở đây tách hai dòng cho dễ nhìn. Trong GX Works2, ladder là **một dòng**: sau tiếp điểm M1 rẽ hai nhánh ra Y2 và Y3, phần mềm tự sinh MPS/MPP như dạng lệnh bên FX3U.'
  },
  lq: ['anb-orb', 'mc'], tu: ['ngan xep', 'stack', 're nhanh', 'nhieu ngo ra'], ma: ['MPS', 'MRD', 'MPP']
},
{
  id: 'mc', nhom: 'co-ban', muc: 'nang-cao', nhan: 'khac', tb: ['ra'],
  ten: 'Khối điều khiển chung (MC/MCR ↔ MCS/MCR)',
  tom: 'Một điều kiện "bao" cả một khối mạch: điều kiện OFF thì cả khối như bị cắt nguồn. Ví dụ: chỉ khi ở chế độ Auto thì cả khối Auto mới chạy.',
  fx: { lenh: 'MC N0 M100 · MCR N0', cu: 'MC (mức lồng N0–N7) (bit) · MCR (mức lồng)', ts: [['N0', 'Mức lồng nhau'], ['M100', 'Bit đánh dấu khối']] },
  xj: { lenh: 'MCS · MCR', cu: 'MCS · MCR (không có tham số)', ts: [['MCS', 'Mở khối, điều kiện là tiếp điểm phía trước'], ['MCR', 'Đóng khối']], ghi: 'Manual Xinje 3-10: **không gõ thẳng MCS/MCR trên ladder** được, mà vẽ bằng đường ngang/dọc. Trong dạng lệnh thì gõ được. Lồng tối đa 10 mức.' },
  khac: ['FX3U cần ghi mức lồng `N0` và một bit `M100`. Xinje **không có tham số**.', 'Cách đơn giản hơn ở cả hai hãng: chia vùng (GROUP) và thêm điều kiện chế độ vào đầu mỗi dòng.'],
  vidu: {
    tieu: 'Ví dụ: khối chỉ chạy ở chế độ Auto',
    ladder: {
      fx: [{ s: [{ k: 'no', a: 'X10', n: 'Auto' }], o: [{ k: 'box', t: 'MC N0 M100' }] }, { s: [{ k: 'no', a: 'X0' }], o: [{ k: 'coil', a: 'Y0' }] }, { s: [], o: [{ k: 'box', t: 'MCR N0' }] }],
      xj: [{ s: [{ k: 'no', a: 'X10', n: 'Auto' }], o: [{ k: 'box', t: 'MCS' }] }, { s: [{ k: 'no', a: 'X0' }], o: [{ k: 'coil', a: 'Y0' }] }, { s: [], o: [{ k: 'box', t: 'MCR' }] }]
    },
    il: { fx: 'LD   X10     ; chế độ Auto\nMC   N0 M100\nLD   X0\nOUT  Y0      ; chỉ chạy khi X10 ON\nMCR  N0', xj: 'LD   X10     ; chế độ Auto\nMCS\nLD   X0\nOUT  Y0      ; chỉ chạy khi X10 ON\nMCR' },
    sim: false
  },
  loi: ['Khi điều kiện MC/MCS OFF, cuộn `OUT` trong khối bị tắt, nhưng bit đã `SET` và timer cộng dồn **giữ nguyên**.'],
  lq: ['group', 'cj', 'mps'], tu: ['khoi dieu khien chung', 'master control', 'che do auto'], ma: ['MC', 'MCR', 'MCS']
},
{
  id: 'inv', nhom: 'co-ban', muc: 'nang-cao', nhan: 'giong', tb: [],
  ten: 'Đảo kết quả & sườn của cả nhánh (INV, MEP, MEF)',
  tom: '`INV` đảo kết quả của các tiếp điểm phía trước (đang ON thành OFF). `MEP`/`MEF` lấy sườn lên/xuống của **kết quả cả nhánh**, không phải của một tiếp điểm.',
  fx: { lenh: 'INV · MEP · MEF', cu: 'Không có tham số', ts: [['INV', 'Đảo kết quả'], ['MEP', 'Sườn lên của kết quả'], ['MEF', 'Sườn xuống của kết quả']] },
  xj: { lenh: 'INV · MEP · MEF', cu: 'Không có tham số', ts: [['INV', 'Đảo kết quả'], ['MEP', 'Sườn lên của kết quả'], ['MEF', 'Sườn xuống của kết quả']], ghi: 'Manual Xinje: MEP/MEF không đặt trên nhánh song song.' },
  khac: 'Giống nhau.',
  vidu: {
    tieu: 'Ví dụ: đếm khi đủ hai điều kiện cùng lúc',
    ladder: [{ s: [{ k: 'no', a: 'X0' }, { k: 'no', a: 'X1' }], o: [{ k: 'box', t: 'MEP → INC D0' }] }],
    il: { fx: 'LD   X0\nAND  X1\nMEP          ; vừa đủ cả hai\nINC  D0', xj: 'LD   X0\nAND  X1\nMEP          ; vừa đủ cả hai\nINC  D0' },
    sim: false
  },
  lq: ['suon', 'pls'], tu: ['dao', 'invert'], ma: ['INV', 'MEP', 'MEF']
},
{
  id: 'ldd', nhom: 'co-ban', muc: 'nang-cao', nhan: 'bay', tb: ['vao'],
  ten: 'Đọc/ghi ngõ vào-ra trực tiếp (Xinje LDD, OUTD)',
  tom: 'Xinje có `LDD`, `ANDD`, `ORD`, `OUTD`: đọc/ghi **ngay** chân X/Y, không chờ hết vòng quét. **Trùng tên** với lệnh so sánh 32 bit của FX3U (`LDD=`, `ANDD=`), rất dễ nhầm.',
  fx: { lenh: 'REF X0 K8', cu: 'REF (đầu nhóm) (số điểm)', ts: [['REF', 'Làm tươi ngõ vào/ra ngay giữa chương trình']], ghi: 'Trên FX3U, `LDD=` `ANDD=` là **so sánh 32 bit**, không phải đọc trực tiếp.' },
  xj: { lenh: 'LDD X0 · OUTD Y0', cu: 'LDD / LDDI / ANDD / ANDDI / ORD / ORDI (X) · OUTD (Y)', ts: [['LDD X0', 'Đọc trạng thái X0 ngay lập tức'], ['OUTD Y0', 'Xuất Y0 ngay lập tức']], ghi: 'Manual Xinje mục 3-6.' },
  khac: ['Chép `ANDD= D8340 K400` từ FX3U sang Xinje là **sai nghĩa**: Xinje hiểu `ANDD` là đọc chân trực tiếp. So sánh 32 bit trên Xinje viết `DAND=`.', 'Mẹo nhớ: Xinje luôn đặt chữ **D ở đầu** để báo 32 bit (`DMOV`, `DLD=`, `DAND=`).'],
  vidu: {
    tieu: 'Ví dụ: cảm biến cần phản ứng thật nhanh',
    ladder: { xj: [{ s: [{ k: 'no', a: 'X0', ta: 'LDD X0' }], o: [{ k: 'box', t: 'OUTD Y0' }] }], fx: [{ s: [{ k: 'no', a: 'X0' }], o: [{ k: 'box', t: 'REF X0 K8' }] }] },
    il: { fx: 'LD   M8000\nREF  X0 K8   ; làm tươi X0–X7 ngay', xj: 'LDD  X0      ; đọc trực tiếp X0\nOUTD Y0      ; xuất trực tiếp Y0' },
    sim: false
  },
  lq: ['ss32'], tu: ['truc tiep', 'doc ngay', 'refresh', 'nham'], ma: ['LDD', 'ANDD', 'ORD', 'OUTD', 'REF']
}
);
