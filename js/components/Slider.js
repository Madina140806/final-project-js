import { createProductCardHTML, TippyFn } from "./Card.js";

function renderDayProducts(products, container) {
    container.innerHTML = '';

    const dayProducts = products.filter((product) => product.goodsOfDay === true);

    dayProducts.forEach((product) => {
        const liEl = document.createElement('li');
        liEl.classList.add('day-products__item', 'swiper-slide');
        liEl.innerHTML = createProductCardHTML(product)
        container.append(liEl)
    })

    TippyFn(container)
}

function dayProductsSwiper() {
    new Swiper('.day-products__slider', {
        slidesPerView: 4,
        spaceBetween: 40,
        navigation: {
            nextEl: '.day-products__navigation-btn--next',
            prevEl: '.day-products__navigation-btn--prev'
        }
    })
}

export async function Slider() {
    const sliderList = document.querySelector('.day-products__list');
    if(!sliderList) return;

    try {
        const response = await fetch('./data/data.json');
        if(!response.ok) {
            throw new Error(`Ошибка загрузки данных: ${response.status}`)
        }

        const products = await response.json();

        renderDayProducts(products, sliderList);

        dayProductsSwiper();
    } catch (error) {
        console.error('Не удалось загрузить товары дня:', error)
    }
}