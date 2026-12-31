const CATS = {
  'di-duong': { name: 'Đồ cho xe và chuyến đi', subs: ['Bơm lốp', 'Hút bụi cầm tay', 'Giá đỡ điện thoại'] },
  'den-led': { name: 'Đèn LED trang trí', subs: ['Đèn Tết', 'Đèn decor', 'Đèn chiếu sao', 'Đèn cảm biến', 'Đèn ngoài trời', 'Quà tặng'] },
  'gia-dung': { name: 'Nhà cửa và thư giãn', subs: ['Nhà thông minh', 'Massage', 'Pha trà', 'Tinh dầu', 'Sưởi ấm', 'Chuông cửa', 'Lau kính', 'Robot cho bé'] },
  'goc-ban': { name: 'Góc bàn và đồng hồ', subs: ['Đồng hồ để bàn', 'Đồng hồ treo tường', 'Đèn màn hình'] },
  'thu-cung': { name: 'Thú cưng', subs: ['Máy lọc nước', 'Máy cho ăn', 'Lõi lọc'] }
};
const COLORS = { 'Đen': '#26262a', 'Trắng': '#e9e9ec', 'Đỏ': '#d9121f', 'Xám': '#8b8d94', 'Đồng': '#b08a4a', 'Vàng ấm': '#ffb65c', 'Hồng': '#ff5d9e', 'Xanh': '#4aa3ff', 'Hồng phấn': '#f0bccb', 'Xanh bạc hà': '#93a99c', 'Tím khói': '#a79cc4', 'Vàng': '#ffd02e', 'Tím': '#8f4de8', 'Xanh lá': '#4f9a78', 'Vân gỗ nhạt': '#b07a48', 'Vân gỗ đậm': '#5a3522', 'Cam': '#ff7a1f', 'Bạc': '#c6cad0', 'Trong suốt': '#dfeaf2', 'Đa màu': '#a565ff' };

/* Sản phẩm nằm ở data-that.js */
const PRODUCTS = [];
const SAMPLE_REVIEWS = [];
const CITIES = 'Hà Nội|TP. Hồ Chí Minh|Đà Nẵng|Hải Phòng|Cần Thơ|Huế|An Giang|Bắc Ninh|Cà Mau|Cao Bằng|Đắk Lắk|Điện Biên|Đồng Nai|Đồng Tháp|Gia Lai|Hà Tĩnh|Hưng Yên|Khánh Hòa|Lai Châu|Lạng Sơn|Lào Cai|Lâm Đồng|Nghệ An|Ninh Bình|Phú Thọ|Quảng Ngãi|Quảng Ninh|Quảng Trị|Sơn La|Tây Ninh|Thái Nguyên|Thanh Hóa|Tuyên Quang|Vĩnh Long'.split('|');
