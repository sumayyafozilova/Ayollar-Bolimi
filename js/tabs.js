/* ========================================
   TABS.JS — Bozor tablarini boshqarish
   (Sotuvda / Xizmatlar / Kurslar / Iqtidor)
   ======================================== */

/* Tab tugmasi bosilganda
   el    = bosilgan tugma elementi
   tabId = qaysi tab ko'rsatilsin ('sotuvda', 'xizmat', 'kurs', 'iqtidor') */
function switchTab(el, tabId) {

  /* Barcha tab tugmalardan 'active' klassini olib tashlash */
  document.querySelectorAll('.tab').forEach(function(tab) {
    tab.classList.remove('active');
  });

  /* Bosilgan tugmaga 'active' klassini qo'shish */
  el.classList.add('active');

  /* Barcha tab kontentlarini yashirish */
  var allTabs = ['sotuvda', 'xizmat', 'kurs', 'iqtidor'];
  allTabs.forEach(function(id) {
    var el = document.getElementById('tab-' + id);
    if (el) el.style.display = 'none';
  });

  /* Tanlangan tabni ko'rsatish */
  var selected = document.getElementById('tab-' + tabId);
  if (selected) selected.style.display = 'grid';
}

/* Sahifa ochilganda birinchi tabni ko'rsatish */
document.addEventListener('DOMContentLoaded', function() {
  var first = document.getElementById('tab-sotuvda');
  if (first) first.style.display = 'grid';
});
