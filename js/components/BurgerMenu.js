export function BurgerMenu() {
    const catalogBtn = document.querySelector('.header__catalog-btn');
    const mainMenu = document.querySelector('.main-menu');
    const menuWrapper = document.querySelector('.main-menu__wrapper');
    const closeBtn = document.querySelector('.main-menu__close');

    function toggleMenu(forceState) {
        if (!catalogBtn || !mainMenu) return;

        const isOpen = mainMenu.classList.toggle('main-menu--active', forceState);
        catalogBtn.setAttribute('aria-expended', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    catalogBtn?.addEventListener('click', () => {
        toggleMenu();
    })

    closeBtn?.addEventListener('click', () => {
        toggleMenu(false);
    })

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mainMenu?.classList.contains('main-menu--active')) {
            toggleMenu(false);
            catalogBtn?.focus();
        }

    })

    document.addEventListener('click', (event) => {
        if (!mainMenu?.classList.contains('main-menu--active')) return;

        const clickedInsidePanel = menuWrapper?.contains(event.target);
        const clickedOnBtn = catalogBtn?.contains(event.target);

        if (!clickedInsidePanel && !clickedOnBtn) {
            toggleMenu(false);
        }
    })
}



