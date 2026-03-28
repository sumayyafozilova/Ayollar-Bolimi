/* ========================================
   COMMENTS.JS — Ommaviy izohlar tizimi
   Izohlar brauzerda saqlanadi (localStorage)
   ======================================== */

/* Sahifa ochilganda izohlarni yuklash */
document.addEventListener('DOMContentLoaded', function () {
  loadComments();
});

/* Izoh yuborish funksiyasi */
function submitComment() {
  var name = document.getElementById('comment-name').value.trim();
  var city = document.getElementById('comment-city').value.trim();
  var text = document.getElementById('comment-text').value.trim();

  /* Tekshirish */
  if (!name) { showToast('❌ Ismingizni kiriting!'); return; }
  if (!text) { showToast('❌ Izoh yozing!'); return; }

  /* Yangi izoh yaratish */
  var comment = {
    id: Date.now(),               /* Unikal ID — hozirgi vaqt */
    name: name,
    city: city || 'Noma\'lum',
    text: text,
    date: new Date().toLocaleDateString('uz-UZ', {
      year: 'numeric', month: 'long', day: 'numeric'
    }),
    likes: 0,
    liked: false
  };

  /* Saqlash */
  var comments = getComments();
  comments.unshift(comment);      /* Yangisi birinchi chiqadi */
  saveComments(comments);

  /* Ekranda ko'rsatish */
  renderComments(comments);

  /* Formani tozalash */
  document.getElementById('comment-name').value = '';
  document.getElementById('comment-city').value = '';
  document.getElementById('comment-text').value = '';

  showToast('✅ Izohingiz qo\'shildi! Rahmat 🌸');
}

/* Like bosish */
function likeComment(id) {
  var comments = getComments();
  comments = comments.map(function(c) {
    if (c.id === id) {
      c.liked = !c.liked;
      c.likes = c.liked ? c.likes + 1 : c.likes - 1;
    }
    return c;
  });
  saveComments(comments);
  renderComments(comments);
}

/* Izohlarni ekranga chiqarish */
function renderComments(comments) {
  var list = document.getElementById('comments-list');
  if (!list) return;

  if (comments.length === 0) {
    list.innerHTML = '<p style="color:var(--muted);text-align:center;padding:40px">Hali izoh yo\'q. Birinchi bo\'lib yozing! 🌸</p>';
    return;
  }

  list.innerHTML = comments.map(function(c) {
    /* Ismning birinchi harfi avatar uchun */
    var initial = c.name.charAt(0).toUpperCase();
    return [
      '<div class="comment-card">',
      '  <div class="comment-header">',
      '    <div class="comment-avatar">' + initial + '</div>',
      '    <div>',
      '      <div class="comment-author-name">' + escapeHtml(c.name) +
              (c.city ? ' <span style="color:var(--muted);font-weight:400;font-size:0.8rem">· ' + escapeHtml(c.city) + '</span>' : '') + '</div>',
      '      <div class="comment-date">' + c.date + '</div>',
      '    </div>',
      '  </div>',
      '  <div class="comment-text">' + escapeHtml(c.text) + '</div>',
      '  <div class="comment-likes">',
      '    <button class="like-btn ' + (c.liked ? 'liked' : '') + '" onclick="likeComment(' + c.id + ')">',
      '      ' + (c.liked ? '❤️' : '🤍') + ' ' + c.likes,
      '    </button>',
      '    <span style="font-size:0.78rem;color:var(--muted)">Foydali deb topdim</span>',
      '  </div>',
      '</div>'
    ].join('\n');
  }).join('\n');
}

/* Izohlarni yuklash */
function loadComments() {
  var comments = getComments();

  /* Agar birinchi marta ochilsa — namuna izohlar qo'shish */
  if (comments.length === 0) {
    comments = [
      {
        id: 1,
        name: 'Maftuna Xoliqova',
        city: 'Toshkent',
        text: 'Bu platforma juda ajoyib g\'oya! Men tortchilik bilan shug\'ullanaman va o\'z mahsulotlarimni ko\'pchilikka ko\'rsatishni xohlardim. Rahmat! 🌸',
        date: '2025 yil, 15 mart',
        likes: 12,
        liked: false
      },
      {
        id: 2,
        name: 'Dilnoza Rahimova',
        city: 'Samarqand',
        text: 'Tikuvchilik bilan shug\'ullanaman, 10 yillik tajribam bor. Bunday platforma orqali ko\'proq mijoz topishga umid qilaman!',
        date: '2025 yil, 18 mart',
        likes: 8,
        liked: false
      },
      {
        id: 3,
        name: 'Sarvinoz Tursunova',
        city: 'Namangan',
        text: 'Ish izlayotgan ayollar uchun ham bo\'lim bor ekan, bu juda yaxshi. Masofadan ishlash imkoniyati bo\'lsa yanada zo\'r bo\'lardi!',
        date: '2025 yil, 20 mart',
        likes: 15,
        liked: false
      }
    ];
    saveComments(comments);
  }

  renderComments(comments);
}

/* localStorage dan olish */
function getComments() {
  try {
    return JSON.parse(localStorage.getItem('ayollar_comments') || '[]');
  } catch (e) {
    return [];
  }
}

/* localStorage ga saqlash */
function saveComments(comments) {
  localStorage.setItem('ayollar_comments', JSON.stringify(comments));
}

/* XSS hujumidan himoya — HTML belgilarni xavfsiz qilish */
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
