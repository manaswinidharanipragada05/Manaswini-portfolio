// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Contact form validation
const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const errBox = document.getElementById('form-errors');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errors = [];

    if (name.length < 2) errors.push('Please enter your name (at least 2 characters).');
    if (!emailRegex.test(email)) errors.push('Please enter a valid email address.');
    if (message.length < 10) errors.push('Message should be at least 10 characters.');

    if (errors.length > 0) {
      errBox.textContent = errors.join(' ');
      errBox.style.display = 'block';
      return;
    }

    errBox.style.display = 'none';
    form.reset();
    alert('Thanks! Your message passed validation. Integrate an API to send it.');
  });
}
