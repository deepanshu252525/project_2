// Countdown Timer
function startTimer() {
  const timerEl = document.getElementById('timer');
  if (!timerEl) return;
  let total = 2 * 3600 + 45 * 60 + 30;
  setInterval(() => {
    if (total <= 0) total = 3 * 3600;
    total--;
    const h = String(Math.floor(total / 3600)).padStart(2, '0');
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    timerEl.textContent = `${h}:${m}:${s}`;
  }, 1000);
}
startTimer();

// Delivery option click highlight
document.querySelectorAll('.delivery-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.delivery-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
  });
});

// Payment method click highlight
document.querySelectorAll('.payment-method').forEach(pm => {
  pm.addEventListener('click', () => {
    document.querySelectorAll('.payment-method').forEach(p => p.classList.remove('selected'));
    pm.classList.add('selected');
  });
});

// Cart quantity formatting
document.querySelectorAll('.search-cat').forEach(sel => {
  sel.addEventListener('change', () => sel.closest('form').submit());
});

// Add to Cart feedback
document.querySelectorAll('.add-to-cart-form, form[action="/cart/add"]').forEach(form => {
  form.addEventListener('submit', function(e) {
    const btn = this.querySelector('button[type="submit"]');
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Added!';
      btn.style.background = '#28a745';
      btn.style.color = '#fff';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.style.color = '';
      }, 800);
    }
  });
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Main image zoom on hover
const mainImg = document.getElementById('mainImg');
if (mainImg) {
  mainImg.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    this.style.transform = `scale(1.05) translate(${-x}px, ${-y}px)`;
  });
  mainImg.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
}

// Format card number input
const cardInput = document.querySelector('input[placeholder*="1234 5678"]');
if (cardInput) {
  cardInput.addEventListener('input', function() {
    let val = this.value.replace(/\D/g, '').substring(0, 16);
    this.value = val.replace(/(\d{4})/g, '$1 ').trim();
  });
}
