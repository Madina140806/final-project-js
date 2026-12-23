export function Accordion() {
    const accordionBtns = document.querySelectorAll('.accordion__btn');

    if(!accordionBtns.length) return;

    accordionBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const isAlreadyActive = btn.classList.contains('accordion__btn--active');



            accordionBtns.forEach((item) => {
                item.classList.remove('accordion__btn--active')
            })

            if(!isAlreadyActive) {
                btn.classList.add('accordion__btn--active')
            }
        })
    })
}