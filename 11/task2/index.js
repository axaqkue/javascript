const form = document.querySelector('.product-form');
const nameInput = document.querySelector('.p-name');
const weightInput = document.querySelector('.p-weight');
const distanceInput = document.querySelector('.p-distance');
const nameError = document.querySelector('.name-error');
const weightError = document.querySelector('.weight-error');
const distanceError = document.querySelector('.distance-error');
const tbody = document.querySelector('.product-table tbody');

const nameRegex = /^[A-Za-zА-Яа-яЁё0-9\s\-]{2,}$/;

const isValidName = (value) => nameRegex.test(value.trim());
const isValidNumber = (value) => {
  const num = Number(value);
  return value.trim() !== '' && !Number.isNaN(num) && num > 0;
};

const validateField = (callback, inputEl, errorEl, message) => {
  if (!callback(inputEl.value)) {
    inputEl.classList.add('invalid');
    errorEl.textContent = message;
    return false;
  }
  inputEl.classList.remove('invalid');
  errorEl.textContent = '';
  return true;
};

nameInput.addEventListener('input', () => {
  validateField(isValidName, nameInput, nameError, 'Введите корректное название (минимум 2 символа)');
});

weightInput.addEventListener('input', () => {
  validateField(isValidNumber, weightInput, weightError, 'Введите положительный вес');
});

distanceInput.addEventListener('input', () => {
  validateField(isValidNumber, distanceInput, distanceError, 'Введите положительное расстояние');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const okName = validateField(isValidName, nameInput, nameError, 'Введите корректное название (минимум 2 символа)');
  const okWeight = validateField(isValidNumber, weightInput, weightError, 'Введите положительный вес');
  const okDistance = validateField(isValidNumber, distanceInput, distanceError, 'Введите положительное расстояние');

  if (!okName || !okWeight || !okDistance) {
    if (!okName) nameInput.focus();
    else if (!okWeight) weightInput.focus();
    else distanceInput.focus();
    return;
  }

  const formData = new FormData(form);
  const name = formData.get('productName').trim();
  const weight = parseFloat(formData.get('productWeight'));
  const distance = parseFloat(formData.get('productDistance'));
  const cost = (weight * distance) / 10;

  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${escapeHtml(name)}</td>
    <td>${weight}</td>
    <td>${distance}</td>
    <td>${cost.toFixed(2)} руб.</td>
  `;
  tbody.appendChild(tr);

  form.reset();
  [nameInput, weightInput, distanceInput].forEach((i) => i.classList.remove('invalid'));
  [nameError, weightError, distanceError].forEach((el) => {
    el.textContent = '';
  });
});

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (s) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[s]));
}