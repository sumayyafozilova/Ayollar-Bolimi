/* ========================================
   MODAL.JS — Kirish / Ro'yxatdan o'tish oynasi
   Bu fayl oynani ochadi, yopadi va formalarni boshqaradi
   ======================================== */

/* Oynani ochish funksiyasi
   Ishlatish: openModal('login') yoki openModal('register') */
function openModal(type) {
  document.getElementById('modal').classList.add('open');
  switchModal(type);
}

/* Oynani yopish — fon bosilganda */
function closeModal(event) {
  if (event.target === document.getElementById('modal')) {
    closeModalDirect();
  }
}

/* Oynani to'g'ridan-to'g'ri yopish */
function closeModalDirect() {
  document.getElementById('modal').classList.remove('open');
}

/* Kirish <-> Ro'yxat almashish */
function switchModal(type) {
  const isLogin = type === 'login';

  // Sarlavhani o'zgartirish
  document.getElementById('modal-title').textContent = isLogin
    ? 'Xush kelibsiz 🌸'
    : "Ro'yxatdan O'ting";

  // Tablarni belgilash
  document.getElementById('tab-login').classList.toggle('active', isLogin);
  document.getElementById('tab-signup').classList.toggle('active', !isLogin);

  // Formalarni ko'rsatish/yashirish
  document.getElementById('form-login').style.display = isLogin ? 'block' : 'none';
  document.getElementById('form-register').style.display = isLogin ? 'none' : 'block';
}

/* Kirish tugmasi bosilganda */
function handleLogin() {
  const phone = document.querySelector('#form-login input[type="text"]').value;
  const password = document.querySelector('#form-login input[type="password"]').value;

  if (!phone || !password) {
    showToast('❌ Telefon va parolni kiriting!');
    return;
  }

  /* 
    KEYINCHALIK: Bu yerda backend API ga so'rov yuboriladi
    fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({phone, password}) })
  */

  closeModalDirect();
  showToast('Xush kelibsiz! 🌸');
}

/* Ro'yxat tugmasi bosilganda */
function handleRegister() {
  const name = document.querySelector('#form-register input[type="text"]').value;
  const phone = document.querySelectorAll('#form-register input[type="text"]')[1]?.value;

  if (!name) {
    showToast('❌ Ismingizni kiriting!');
    return;
  }

  /*
    KEYINCHALIK: Bu yerda backend API ga so'rov yuboriladi
    fetch('/api/auth/register', { method: 'POST', body: JSON.stringify({...}) })
  */

  closeModalDirect();
  showToast("Ro'yxatdan muvaffaqiyatli o'tdingiz! 🎉");
}
