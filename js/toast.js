/* ========================================
   TOAST.JS — Pastki bildirishnoma xabarlari
   
   Ishlatish: showToast('Xabar matni')
   ======================================== */

function showToast(message) {
  var toast = document.getElementById('toast');
  var toastMsg = document.getElementById('toast-msg');

  /* Xabarni o'rnatish */
  toastMsg.textContent = message;

  /* Ko'rsatish */
  toast.classList.add('show');

  /* 3 soniyadan keyin yashirish */
  setTimeout(function() {
    toast.classList.remove('show');
  }, 3000);
}
