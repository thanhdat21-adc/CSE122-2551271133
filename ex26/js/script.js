const frmClb = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

const showResult = () => {
  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = frmClb.elements.lop.value;
  const kn = frmClb.elements.kn.value;

  ketQua.textContent =
    `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kn}`;
  ketQua.classList.remove('d-none');
};

frmClb.addEventListener('submit', (e) => {
  e.preventDefault();
  if (frmClb.checkValidity()) {
    showResult();
  }
});

frmClb.addEventListener('reset', () => {
  ketQua.classList.add('d-none');
  ketQua.textContent = '';
});
