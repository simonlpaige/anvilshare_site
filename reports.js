// These are examples. Switching views never requests or stores customer data.
const picker = document.querySelector('.picker');
const buttons = picker.querySelectorAll('button');
picker.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const item of buttons) {
      const selected = item === button;
      item.setAttribute('aria-pressed', String(selected));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    }
  });
}
