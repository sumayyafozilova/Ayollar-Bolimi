/* ========================================
   CATEGORIES.JS — Kategoriya tanlash
   ======================================== */

/* Kategoriya kartasi bosilganda
   el      = bosilgan karta
   catSlug = kategoriya nomi ('taom', 'soch', 'qol'...) */
function filterCat(el, catSlug) {

  /* Barcha kategoriyalardan 'active' klassini olib tashlash */
  document.querySelectorAll('.cat-card').forEach(function(card) {
    card.classList.remove('active');
  });

  /* Bosilgan kategoriyaga 'active' klassini qo'shish */
  el.classList.add('active');

  /* Kategoriya nomini olish */
  var catName = el.querySelector('.cat-name').textContent;
  showToast('📂 ' + catName + ' tanlandi');

  /* Bozor bo'limiga silliq o'tish */
  document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' });

  /*
    KEYINCHALIK: Bu yerda API dan shu kategoriyaning mahsulotlari olinadi
    fetch('/api/products?category=' + catSlug)
      .then(res => res.json())
      .then(products => renderProducts(products))
  */
}


/* ========================================
   CART.JS — Savat va buyurtma
   ======================================== */

/* Savatga qo'shish tugmasi bosilganda */
function addToCart() {
  showToast("🛒 Savatchaga qo'shildi!");

  /*
    KEYINCHALIK: Bu yerda foydalanuvchi login qilganmi tekshiriladi
    va buyurtma API ga yuboriladi:
    
    const token = localStorage.getItem('token');
    if (!token) {
      openModal('login');
      return;
    }
    fetch('/api/orders', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token },
      body: JSON.stringify({ item_id, item_type: 'product' })
    })
  */
}

/* Ish arizasi berish */
function applyJob() {
  showToast('✅ Ariza yuborildi!');
}

/* Sahifaga o'tish */
function scrollTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}
