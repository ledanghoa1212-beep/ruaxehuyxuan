// ============================================
// HÀM CUỘN ĐẾN MỘT PHẦN CỦA TRANG
// Dùng cho các nút điều hướng trên nav và hero
// ============================================
function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// HÀM MỞ / ĐÓNG ACCORDION
// Mỗi lần chỉ mở 1 mục, các mục còn lại tự đóng
// ============================================
function toggle(type) {
  const body  = document.getElementById('body-' + type);
  const arrow = document.getElementById('arrow-' + type);
  const isOpen = body.classList.contains('open');

  // Đóng tất cả accordion đang mở
  document.querySelectorAll('.acc-body').forEach(b => b.classList.remove('open'));
  document.querySelectorAll('.acc-arrow').forEach(a => a.classList.remove('open'));

  // Nếu trước đó đóng thì mở lên, nếu đang mở thì thôi (đã đóng ở trên)
  if (!isOpen) {
    body.classList.add('open');
    arrow.classList.add('open');
  }
}

// ============================================
// HÀM ĐÓNG POPUP KHI BẤM RA NGOÀI
// ============================================
function closePopup(e) {
  const popup = document.getElementById('contactPopup');
  if (e.target === popup) {
    popup.classList.remove('show');
  }
}
