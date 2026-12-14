/* Dữ liệu chung: nhóm lệnh, danh sách bài học (đợt 2).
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

/* SOTAY.thietbi: xem data/thiet-bi.js */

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
