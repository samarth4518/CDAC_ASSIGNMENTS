const banners = document.querySelectorAll('.banner');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let index = 0;

function showBanner(i) {
  if (!banners.length) return;
  banners.forEach(b => b.classList.remove('active'));
  banners[i].classList.add('active');
}

if (prevBtn && nextBtn && banners.length) {
  nextBtn.addEventListener('click', () => {
    index = (index + 1) % banners.length;
    showBanner(index);
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + banners.length) % banners.length;
    showBanner(index);
  });
}

document.querySelectorAll('form[data-demo-form]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const status = form.querySelector('.form-status');
    if (form.hasAttribute('data-register-form')) {
      const pw = form.querySelector('input[name="password"]');
      const confirm = form.querySelector('input[name="confirmPassword"]');
      if (pw && confirm && pw.value !== confirm.value) {
        if (status) {
          status.textContent = 'Passwords do not match. Please re-enter.';
          status.style.borderColor = 'rgba(248, 113, 113, 0.5)';
          status.style.backgroundColor = 'rgba(248, 113, 113, 0.14)';
          status.style.color = '#fca5a5';
          status.classList.add('show');
        }
        return;
      }
    }
    const message = form.getAttribute('data-success-msg') || 'Form submitted successfully!';
    if (status) {
      status.style.borderColor = '';
      status.style.backgroundColor = '';
      status.style.color = '';
      status.textContent = message;
      status.classList.add('show');
    }
    form.reset();
  });
});
