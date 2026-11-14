for (const button of document.querySelectorAll('.password-toggle')) {
  const input = document.getElementById(button.getAttribute('aria-controls'));
  if (!input) continue;

  button.hidden = false;
  button.addEventListener('click', () => {
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    button.dataset.visible = String(visible);
    button.setAttribute('aria-label', (visible ? 'ซ่อน' : 'แสดง') + button.dataset.passwordLabel);
  });
}
