// Safe initialization after DOM ready
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for nav links
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const href = a.getAttribute('href');
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // Reveal on scroll (sections & cards)
  const revealEls = document.querySelectorAll('section, .card, .skill-card, .about-item, .project-card');
  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;
    revealEls.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) el.classList.add('show');
      else el.classList.remove('show');
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // Typing effect (only if .typing exists)
  const typingEl = document.querySelector('.typing');
  if (typingEl) {
    const text = "Full Stack .NET Developer focused on clean architecture, fast UX and reliable backends.";
    let i = 0;
    function type() {
      typingEl.textContent = text.slice(0, i++);
      if (i <= text.length) setTimeout(type, 36);
    }
    type();
  }

  // Contact form handler (mailto fallback)
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const email = (form.querySelector('[name="email"]')?.value || '').trim();
      const message = (form.querySelector('[name="message"]')?.value || '').trim();

      if (!name || !email || !message) {
        if (formMessage) {
          formMessage.textContent = 'Please fill all fields.';
          formMessage.style.color = '#fca5a5';
        }
        return;
      }

      // build mailto link (opens user's mail client)
      const to = 'yourmail@example.com'; // <-- change to your real email
      const subject = encodeURIComponent(`Message from ${name} (${email})`);
      const body = encodeURIComponent(`${message}\n\n---\nFrom: ${name}\nEmail: ${email}`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

      if (formMessage) {
        formMessage.textContent = 'Opening your mail client...';
        formMessage.style.color = '#bde5c8';
      }
      form.reset();
    });
  }

  // small helpful console message
  console.log('Portfolio script loaded');
});
