const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary');
menu.hidden = false;
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
});
navigation.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const inquiry = document.querySelector('#inquiry');
if (inquiry) {
  const type = inquiry.querySelector('select');
  const requested = new URLSearchParams(location.search).get('type');
  if (Array.from(type.options).some(option => option.value === requested)) {
    type.value = requested;
  }
  const submitButton = inquiry.querySelector('button[type="submit"]');
  const status = inquiry.querySelector('[role="status"]');

  inquiry.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled || !inquiry.reportValidity()) return;

    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
    status.textContent = 'Sending your inquiry…';

    try {
      const response = await fetch(inquiry.action, {
        method: 'POST',
        body: new FormData(inquiry),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Submission failed');
      inquiry.reset();
      status.textContent = 'Thank you. Your inquiry has been sent.';
    } catch (error) {
      status.textContent = 'Your inquiry could not be sent. Please try again.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Send inquiry';
    }
  });
}
