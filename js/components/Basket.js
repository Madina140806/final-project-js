export async function Basket() {
    const basketEl = document.querySelector('.basket');
    const basketBtn = basketEl?.closest('.header__user-item')?.querySelector('.header__user-btn');
    const basketList = document.querySelector('.basket__list');
    const emptyBlock = document.querySelector('.basket__empty-block');
    const countEl = document.querySelector('.header__user-count');

    if (!basketEl || !basketBtn || !basketList) return;

    let allProducts = [];
    try {
        const response = await fetch('./data/data.json');
        if (response.ok) {
            allProducts = await response.json();

        }
    } catch (error) {
        console.error('Ошибка загрузки товаров для корзины:', error)
    }

    function updateBasketState() {
        const itemsCount = basketList.children.length;

        if (countEl) {
            countEl.textContent = itemsCount;
        }

        if (emptyBlock) {
            emptyBlock.style.display = itemsCount > 0 ? 'none' : '';
        }

        let orderLink = basketEl.querySelector('.basket__link');
        if (itemsCount > 0 && !orderLink) {
            basketEl.insertAdjacentHTML(
                'beforeend',
                '<a class="basket__link btn" href="#">Перейти к оформлению</a>'
            )
        } else if (itemsCount === 0 && orderLink) {
            orderLink.remove();
        }
    }

    updateBasketState();

    basketBtn.addEventListener('click', () => {
        basketEl.classList.toggle('basket--active');
    });


    basketBtn.addEventListener('click', (event) => {
        const clickedInsideBasket = basketEl.contains(event.target);
        const clickedOnBtn = basketBtn.contains(event.target);
        const clickedAddBtn = event.target.closest('.product-card__link[data-id]');

        if (!clickedInsideBasket && !clickedOnBtn && !clickedAddBtn) {
            basketEl.classList.remove('basket--active');
        }
    })

    document.addEventListener('click', (event) => {
        const addBtn = event.target.closest('.product-card__link[data-id]');
        if (!addBtn) return;

        event.preventDefault();

        const productId = Number(addBtn.dataset.id);
        const product = allProducts.find((item) => item.id === productId);
        if (!product) return;

        const itemHTML = createBasketItemHTML(product);
        basketList.insertAdjacentHTML('beforeend', itemHTML);
        updateBasketState();
    })

    basketList.addEventListener('click', (event) => {
        const closeBtn = event.target.closest('.basket__close, .basket__item-close');
        if (!closeBtn) return;

        event.stopPropagation();

        const basketItem = closeBtn.closest('.basket__item');
        basketItem?.remove();
        updateBasketState();
    })


    function createBasketItemHTML(product) {
        const imageSrc = product.image.replace('../', '');
        const priceFormatted = product.price.new.toLocaleString('ru-RU');

        return `
    <li class="basket__item">
      <div class="basket__img">
        <img src="${imageSrc}" alt="${product.name}" height="60" width="60">
      </div>
      <span class="basket__name">${product.name}</span>
      <span class="basket__price">${priceFormatted} руб</span>
      <button class="basket__close basket__item-close" type="button" aria-label="Удалить товар">
        <svg class="main-menu__icon" width="24" height="24" aria-hidden="true">
          <use xlink:href="images/sprite.svg#icon-close"></use>
        </svg>
      </button>
    </li>
  `;
    }
}