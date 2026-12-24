/* Thông tin công ty và các mức phí. Sửa ở đây là toàn bộ website đổi theo. */
const CONFIG = {
  brand: 'GIGI SHANG',
  site: '', // tên miền, ví dụ 'https://tenmien.vn'. Điền xong chạy: node tools/tao-trang-seo.js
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
    main: ['den-day-phao-hoa', 'den-ban-khong-day']
  },
  // Phí mẫu
  freeShipFrom: 500000, shipStandard: 25000, shipFast: 45000,
  freightPerKg: 28000,      // cước Quảng Châu - Việt Nam, đồng/kg
  cnyRate: 3650,            // tỷ giá mẫu, đồng/tệ
  serviceFee: 0.03,         // phí mua hộ
  depositRate: 0.5,         // đặt cọc hàng nhập
  tiers: [[1, 0.72], [5, 0.65], [20, 0.58]], // [bội số của MOQ, hệ số giá so với giá lẻ]
  coupons: {
    GIGI10: { label: 'Giảm 10% hàng lẻ, tối đa 100.000đ', off: g => Math.min(g * 0.1, 100000) },
    LED50: { label: 'Giảm 50.000đ cho hàng lẻ từ 400.000đ', min: 400000, off: () => 50000 }
  }
};
