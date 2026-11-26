// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Configure your real checkout URLs here before publishing.
const checkoutUrls = {
  starter: 'https://YOUR-CHECKOUT-URL.com/starter',
  advanced: 'https://YOUR-CHECKOUT-URL.com/advanced',
  ultimate: 'https://YOUR-CHECKOUT-URL.com/ultimate'
};

document.querySelectorAll('.buy-link').forEach(button => {
  const packageName = button.dataset.package;
  button.href = checkoutUrls[packageName] || '#';
  button.addEventListener('click', event => {
    const destination = checkoutUrls[packageName];
    if (!destination || destination.includes('YOUR-CHECKOUT-URL')) {
      event.preventDefault();
      alert('Please add your real checkout URL in script.js before publishing.');
    }
  });
});

// Keep FAQ interaction native and accessible; multiple answers can remain open.
