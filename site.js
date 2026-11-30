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
  inquiry.querySelector('button').disabled = false;
  inquiry.addEventListener('submit', (event) => {
    event.preventDefault();
    const lines = [
      'Movement Partners inquiry draft',
      'Name: ' + inquiry.querySelector('#name').value,
      'Email: ' + inquiry.querySelector('#email').value,
      'Inquiry type: ' + type.selectedOptions[0].text,
      '',
      inquiry.querySelector('textarea').value
    ];
    const url = URL.createObjectURL(new Blob([lines.join('\n')], {type: 'text/plain'}));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'movement-partners-inquiry.txt';
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    inquiry.querySelector('[role=status]').textContent = 'Draft download requested. Your inquiry is still on your device.';
  });
}
