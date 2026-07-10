const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const emailAddress = 'judefrancissantiago07@gmail.com';
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`;
const gmailComposeButtons = document.querySelectorAll('[data-gmail-compose]');

const toast = document.createElement('div');
toast.className = 'toast-message';
toast.setAttribute('role', 'status');
toast.setAttribute('aria-live', 'polite');
toast.hidden = true;
document.body.appendChild(toast);

let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2500);
}

gmailComposeButtons.forEach((gmailComposeButton) => {
  gmailComposeButton.addEventListener('click', (event) => {
    event.preventDefault();

    const openedWindow = window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');

    if (!openedWindow) {
      window.location.href = gmailComposeUrl;
    }

    showToast('Opening Gmail with ' + emailAddress + ' filled in.');
  });
});

const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') {
      return;
    }
    const target = document.querySelector(targetId);
    if (!target) {
      return;
    }
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
