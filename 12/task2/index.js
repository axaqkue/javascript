const promocodeObj = {
  promocode: "PROM50",
  gift: "Скидка 50%"
};

const promoContainer = document.querySelector('.promo-container');
const promoForm = document.querySelector('.promo-form');
const promoInput = document.querySelector('.promo-input');
const promoMessage = document.querySelector('.promo-success-message');

function getCookie() {
  if (!document.cookie) return {};
  return document.cookie.split('; ').reduce((acc, item) => {
    const [name, value] = item.split('=');
    if (name) {
      acc[name] = decodeURIComponent(value || '');
    }
    return acc;
  }, {});
}

function setCookie(name, value, days = 7) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${date.toUTCString()};path=/`;
}

function deleteCookie(name) {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}

function applyPromocode(giftText, codeText) {
  promoContainer.classList.add('success');
  promoMessage.textContent = `Промокод применён. ${giftText}`;
  promoInput.value = codeText;
}

function resetPromocode() {
  promoContainer.classList.remove('success');
  promoMessage.textContent = '';
  promoInput.value = '';
}

function initCookie() {
  const cookie = getCookie();
  if (cookie.activePromo === promocodeObj.promocode) {
    applyPromocode(promocodeObj.gift, promocodeObj.promocode);
  }
}

promoForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const inputValue = promoInput.value.trim().toUpperCase();

  if (inputValue === promocodeObj.promocode.toUpperCase()) {
    setCookie('activePromo', promocodeObj.promocode);
    applyPromocode(promocodeObj.gift, promocodeObj.promocode);
  } else {
    deleteCookie('activePromo');
    resetPromocode();
  }
});

initCookie();