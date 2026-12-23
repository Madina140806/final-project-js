export function Location (){
    const cityBtn = document.querySelector('.location__city');
    const cityName = document.querySelector('.location__city-name');
    const cityLinks = document.querySelectorAll('.location__sublink');

    if(!cityBtn || !cityName) return;

    cityBtn.addEventListener('click', () => {
        cityBtn.classList.toggle('location__city--active');

    })

    cityLinks.forEach((link) => {
        link.addEventListener('click', () => {
            cityName.textContent = link.textContent.trim();
            cityBtn.classList.remove('location__city--active');
        })
    })

    document.addEventListener('click', (event) => {
        if(!event.target.closest('.location')) {
            cityBtn.classList.remove('location__city--active')
        }
    })
}