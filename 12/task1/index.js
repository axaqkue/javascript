const giftArr = [
  {
    title: "Скидка 20% на первую покупку в нашем магазине!",
    icon: "img/discount.svg"
  },
  {
    title: "Скидка 10% на всё!",
    icon: "img/discount_2.svg"
  },
  {
    title: "Подарок при первой покупке в нашем магазине!",
    icon: "img/gift.svg"
  },
  {
    title: "Бесплатная доставка для вас!",
    icon: "img/delivery.svg"
  },
  {
    title: "Сегодня день больших скидок!",
    icon: "img/discount_3.svg"
  }
];

function createGiftPopup() {
  const randomIndex = Math.floor(Math.random() * giftArr.length);
  const gift = giftArr[randomIndex];

  const overlay = document.createElement('div');
  overlay.className = 'popup-overlay';

  const card = document.createElement('div');
  card.className = 'popup-card';

  const iconContainer = document.createElement('div');
  iconContainer.className = 'popup-icon-container';

  const icon = document.createElement('img');
  icon.className = 'popup-icon';
  icon.alt = 'Иконка подарка';

  const emoji = document.createElement('span');
  emoji.className = 'popup-emoji';
  emoji.textContent = '🎁';
  emoji.style.display = 'none';

  icon.onerror = () => {
    icon.style.display = 'none';
    emoji.style.display = 'block';
  };
  icon.src = gift.icon;

  iconContainer.append(icon, emoji);

  const content = document.createElement('div');
  content.className = 'popup-content';

  const title = document.createElement('p');
  title.className = 'popup-title';
  title.textContent = gift.title;

  const closeBtn = document.createElement('button');
  closeBtn.className = 'popup-close-btn';
  closeBtn.type = 'button';
  closeBtn.textContent = 'Отлично!';

  closeBtn.addEventListener('click', () => {
    overlay.remove();
  });

  content.append(title, closeBtn);
  card.append(iconContainer, content);
  overlay.append(card);
  document.body.append(overlay);
}

setTimeout(createGiftPopup, 3000);