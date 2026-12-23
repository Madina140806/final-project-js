import { renderCards } from "./Card.js";

const ITEMS_PER_PAGE = 6;



export async function Filter() {
    const form = document.querySelector('.catalog-form');
    const sortSelect = document.querySelector('.catalog__sort-select');
    const catalogList = document.querySelector('.catalog__list');
    const paginationList = document.querySelector('.catalog__pagination');

    if (!form || !catalogList) return;

    let allProducts = [];
    let filteredSorted = [];
    let currentPage = 1;

    try {
        const response = await fetch('./data/data.json');
        if (!response.ok) throw new Error(`Ошибка загрузки: ${response.status}`);
        allProducts = await response.json()
    } catch (error) {
        console.error('Ошибка при загрузке товаров для фильтрации:', error);
        return
    }


    function filterCounts() {
        const checkboxes = form.querySelectorAll('input[name="type"]');

        checkboxes.forEach((checkbox) => {
            const typeValue = checkbox.value;
            const countEl = checkbox.closest('.custom-checkbox')?.querySelector('.custom-checkbox__count');

            if (countEl) {
                const count = allProducts.filter((product) => product.type.includes(typeValue)).length;
                countEl.textContent = count;
            }
        })

    }

    function renderPage(page) {
        currentPage = page;

        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        const pageProducts = filteredSorted.slice(start, end);

        renderCards(pageProducts, catalogList);
        renderPagination();
    }

    function renderPagination() {
        if (!paginationList) return;

        paginationList.innerHTML = '';
        const totalPages = Math.ceil(filteredSorted.length / ITEMS_PER_PAGE);

        if (totalPages <= 1) return;

        for (let i = 1; i <= totalPages; i++) {
            const liEl = document.createElement('li');
            liEl.className = 'catalog__pagination-item';

            const btnEl = document.createElement('button');
            btnEl.className = 'catalog__pagination-link';
            btnEl.type = 'button';
            btnEl.textContent = i;

            if (i === currentPage) {
                btnEl.classList.add('catalog__pagination-link--active');
                btnEl.disabled = true;
            }

            btnEl.addEventListener('click', () => {
                renderPage(i);
                catalogList.scrollIntoView({ behavior: 'smooth', block: 'start' })
            })

            liEl.append(btnEl);
            paginationList.append(liEl)

        }
    }

    function applyFilterandSort() {
        const checkedTypes = Array.from(
            form.querySelectorAll('input[name="type"]:checked')
        ).map((checkbox) => checkbox.value);

        const statusValue = form.querySelector('input[name="status"]:checked')?.value;

        const filteredProducts = allProducts.filter((product) => {
            const matchesType = checkedTypes.length === 0 || checkedTypes.some((type) => product.type.includes(type));


            const isAvailable = product.availability.moscow > 0 || product.availability.orenburg > 0 || product.availability.saintPetersburg > 0;


            const matchesStatus = statusValue === 'instock' ? isAvailable : true;
            return matchesType && matchesStatus;
        })


        const sortValue = sortSelect?.value;
        filteredSorted = [...filteredProducts].sort((a, b) => {
            if (sortValue === 'price-min') {
                return a.price.new - b.price.new;
            }

            if (sortValue === 'price-max') {
                return b.price.new - a.price.new;
            }

            if (sortValue === 'rating-max') {
                return b.rating - a.rating;
            }

            return 0
        })

        renderPage(1)
    }

    form.addEventListener('change', applyFilterandSort);

    sortSelect?.addEventListener('change', applyFilterandSort);

    form.addEventListener('reset', () => {
        setTimeout(applyFilterandSort, 0)
    })

    filterCounts();
    applyFilterandSort();
}