(function initPriceSorter() {
  let prices = [100, 500, 250, 750, 300];

  const list = document.querySelector('.prices-list');
  const ascBtn = document.querySelector('.sort-asc');
  const descBtn = document.querySelector('.sort-desc');

  const render = () => {
    list.innerHTML = '';
    prices.forEach((price) => {
      const li = document.createElement('li');
      li.textContent = price + ' ₽';
      list.appendChild(li);
    });
  };

  const sortAsc = () => {
    prices = [...prices].sort((a, b) => a - b);
    render();
  };

  const sortDesc = () => {
    prices = [...prices].sort((a, b) => b - a);
    render();
  };

  ascBtn.addEventListener('click', sortAsc);
  descBtn.addEventListener('click', sortDesc);

  render();
})();