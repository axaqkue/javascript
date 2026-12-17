const form = document.querySelector('.survey-form');
const nameInput = document.querySelector('.name-input');
const emailInput = document.querySelector('.email-input');
const nameError = document.querySelector('.name-error');
const emailError = document.querySelector('.email-error');
const ratingInput = document.querySelector('.rating-input');
const ratingValue = document.querySelector('.rating-value');
const result = document.querySelector('.result');

ratingInput.addEventListener('input', (event) => {
  ratingValue.textContent = event.target.value;
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidName = (value) => value.trim().length > 0;
const isValidEmail = (value) => emailRegex.test(value.trim());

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
  validateField(isValidName, nameInput, nameError, 'Введите имя пользователя');
});

emailInput.addEventListener('input', () => {
  validateField(isValidEmail, emailInput, emailError, 'Введите корректный Email (например, mail@mail.ru)');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const okName = validateField(isValidName, nameInput, nameError, 'Введите имя пользователя');
  const okEmail = validateField(isValidEmail, emailInput, emailError, 'Введите корректный Email (например, mail@mail.ru)');

  if (!okName || !okEmail) {
    result.style.display = 'none';
    (!okName ? nameInput : emailInput).focus();
    return;
  }

  const formData = new FormData(form);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const gender = formData.get('gender');
  const rating = formData.get('rating');
  const comments = formData.get('comments').trim();
  const interests = formData.getAll('interest');

  result.style.display = 'block';
  result.innerHTML = `
    <h2>Результаты опроса:</h2>
    <p><strong>Имя пользователя:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Пол:</strong> ${escapeHtml(gender)}</p>
    <p><strong>Оценка сервиса:</strong> ${escapeHtml(rating)}</p>
    <p><strong>Интересы пользователя:</strong> ${interests.length ? interests.map(escapeHtml).join(', ') : 'не выбраны'}</p>
    <p><strong>Дополнительные комментарии:</strong> ${comments ? escapeHtml(comments) : '—'}</p>
  `;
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