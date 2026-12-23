export function Validate() {
    const formEl = document.querySelector('.questions__form');
    if (!formEl || typeof JustValidate === 'undefined') return;

    const validator = new JustValidate(formEl, {
        errorFieldCssClass: 'is-invalid'
    })

    validator
        .addField('#name', [
            {
                rule: 'required',
                errorMessage: 'Введите ваше имя',
            },
            {
                rule: 'minLength',
                value: 3,
                errorMessage: 'Имя должно содержать минимум 3 символа',
            },
            {
                rule: 'maxLength',
                value: 20,
                errorMessage: 'Имя должно содержать максимум 20 символов',
            },
        ])

        .addField('#email', [
            {
                rule: 'required',
                errorMessage: 'Введите вашу почту',
            },
            {
                rule: 'email',
                errorMessage: 'Введите корректный адрес электронной почты',
            },
        ])
        .addField('#agree', [
            {
                rule: 'required',
                errorMessage: 'Необходимо согласие на обработку данных',
            },
        ])

        .onSuccess(async (event) => {
            event.preventDefault();

            const submitBtn = formEl.querySelector('.questions__btn');
            if (submitBtn) submitBtn.disabled = true;

            const formData = {
                name: formEl.querySelector('#name').value.trim(),
                email: formEl.querySelector('#email').value.trim(),
                agree: formEl.querySelector('#agree').checked
            }

            try {
                const response = await fetch('https://httpbin.org/post', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData),
                })
                if (!response.ok) {
                    throw new Error(`Ошибка сервера: ${response.status}`);
                }
                showModal(
                    'Заявка успешно отправлена!',
                    'Спасибо за обращение. Наши эксперты по светотехнике свяжутся с вами в ближайшее время.',
                    true
                )
                formEl.reset();

                validator.refresh();
            } catch (error) {
                console.error('Ошибка отправки формы', error)


                showModal(
                    'Не удалось отправить форму',
                    'Произошла ошибка при передаче данных. Пожалуйста, проверьте соединение и попробуйте снова.',
                    false
                )
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        })
}

function showModal(title, text, isSucces) {
    document.querySelector('custom-modal')?.remove();

    const modal = document.createElement('div');
    modal.className = isSucces ? 'custom-modal' : 'custom-modal custom-modal--error';

    modal.innerHTML = `
        <div class = "custom-modal__box" >
            <button class="custom-modal__close" type="button" aria-label="Закрыть окно">
                <svg width="24" height="24" aria-hidden="true">
                    <use xlink:href="images/sprite.svg#icon-close"></use>
                </svg>
            </button>
            <h3 class="custom-modal__title">${title}</h3>
            <p class="custom-modal__text">${text}</p>
        </div>
    `

    document.body.append(modal);

    function closeModal() {
        modal.remove();
        document.removeEventListener('keydown', onEscPress)
    }

    function onEscPress(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    }

    modal.querySelector('.custom-modal__close')?.addEventListener('click', closeModal)

    modal.addEventListener('click', (event) => {
        if(event.target === modal) {
            closeModal()
        }
    })

    document.addEventListener('keydown', onEscPress)
}