const cardTextInput = document.getElementById('cardText');
const cardColorSelect = document.getElementById('cardColor');
const card = document.getElementById('card');

const colors = {
  red: '#d32f2f',
  blue: '#1976d2',
  green: '#2e7d32'
};

card.style.backgroundColor = colors[cardColorSelect.value];

cardTextInput.addEventListener('input', () => {
  card.textContent = cardTextInput.value || 'Ваша карта';
});

cardTextInput.addEventListener('focus', () => {
  cardTextInput.style.borderColor = '#1976d2';
  cardTextInput.style.backgroundColor = '#eef6ff';
});

cardTextInput.addEventListener('blur', () => {
  cardTextInput.style.borderColor = '';
  cardTextInput.style.backgroundColor = '';
});

cardColorSelect.addEventListener('change', () => {
  card.style.backgroundColor = colors[cardColorSelect.value] || cardColorSelect.value;
});