// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Mobile nav toggle ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Hero terminal typing sequence removed ----------

// ---------- Contact form ----------
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    message: document.getElementById('message').value.trim()
  };

  submitBtn.disabled = true;
  submitBtn.textContent = 'sending...';
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (res.ok) {
      formStatus.textContent = data.message || 'Message sent — thank you!';
      formStatus.classList.add('ok');
      contactForm.reset();
    } else {
      formStatus.textContent = data.message || 'Something went wrong. Please try again.';
      formStatus.classList.add('err');
    }
  } catch (err) {
    formStatus.textContent = 'Could not reach the server. Please email me directly instead.';
    formStatus.classList.add('err');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'send message';
  }
});

// ---------- Scroll-based nav background ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.borderBottomColor = 'rgba(38, 49, 74, 1)';
  }
});
