/* Thông tin công ty và các mức phí. Sửa ở đây là toàn bộ website đổi theo. */
const CONFIG = {
  brand: 'GIGI SHANG',
  site: 'https://ggshang.com', // tên miền. Đổi xong chạy: node tools/tao-trang-seo.js
  // Chỗ trong ngoặc vuông là chỗ trống, thay bằng thông tin thật trước khi mở bán.
  company: 'CÔNG TY TNHH SMFOX',
  taxId: '0110391564',
  address: 'Số 161 Kim Mã, Phường Giảng Võ, TP Hà Nội',
  hotline: '[Số hotline]',
  email: '[Email hỗ trợ]',
  bank: { name: '[Ngân hàng]', number: '[Số tài khoản]', owner: '[Chủ tài khoản]' },
  // Chủ đề Tết. Tự tắt khi sang mùng 1. Muốn tắt sớm: đổi on thành false.
  tet: {
    on: true, date: '2027-02-06T00:00:00+07:00', name: 'Tết Đinh Mùi',
    orderBy: '2027-01-28', // đặt hết ngày này thì kịp nhận trước Tết, sửa theo đơn vị giao hàng
    main: ['den-day-hoa-dao', 'den-tulip', 'den-day-bong-edison', 'den-day-hoa-soi-quang', 'den-cau-thuy-tinh-nut'] // đèn Tết ở trang chủ, lời giới thiệu nằm ở TETCOPY trong pages.js
  },
  // Phí mẫu
  freeShipFrom: 500000, shipStandard: 25000, shipFast: 45000, days: '2-4', daysFast: '1-2',
  freightPerKg: 28000,      // cước Quảng Châu - Việt Nam, đồng/kg
  cnyRate: 3650,            // tỷ giá mẫu, đồng/tệ
  serviceFee: 0.03,         // phí mua hộ
  depositRate: 0.5,         // đặt cọc hàng nhập
  tiers: [[1, 0.72], [5, 0.65], [20, 0.58]], // [bội số của MOQ, hệ số giá so với giá lẻ]
  // Giá nơi khác đang bán CÙNG MẪU, chỉ điền giá thật có link kiểm tra được. Web tự ghi "Shop X bán ...", tự tính rẻ hơn bao nhiêu,
  // và tự ẩn khi giá đó không cao hơn giá mình hoặc đã xem quá 30 ngày. Mẫu: 'den-tulip': { gia: 590000, noi: 'Shop X', link: 'https://...', ngay: '2026-12-31' }
  giaNoiKhac: {},
  coupons: {
    GIGI10: { label: 'Giảm 10% hàng lẻ, tối đa 100.000đ', en: '10% off retail items, up to 100.000đ', off: g => Math.min(g * 0.1, 100000) },
    LED50: { label: 'Giảm 50.000đ cho hàng lẻ từ 400.000đ', en: '50.000đ off retail items from 400.000đ', min: 400000, off: () => 50000 }
  },
  // Thị trường Úc. Đè lên các mục cùng tên ở trên khi khách xem bản Úc. TẤT CẢ là số tạm, chốt lại với đơn vị vận chuyển trước khi bán.
  au: {
    freeShipFrom: 99, shipStandard: 9.95, shipFast: 19.95, // đô la Úc
    days: '8-15', daysFast: '5-9',                         // ngày làm việc
    coupons: { GIGI10: { label: 'Giảm 10%, tối đa A$15', en: '10% off, up to A$15', off: g => Math.min(g * 0.1, 15) } }
  }
};
