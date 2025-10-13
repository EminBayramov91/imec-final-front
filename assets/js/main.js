let currentLanguage = "en";
const languageFunction = (button, icon, dropdown) => {
    const langBtn = document.querySelector(button);
    const btnArrow = document.querySelector(icon);
    const langDropdown = document.querySelector(dropdown);
    const currentLang = langBtn.querySelector(".current-lang");
    const langOptions = langDropdown.querySelectorAll(".lang-option");


    langBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        langDropdown.classList.toggle('active-dropdown');
        btnArrow.classList.toggle('active-icon');
    });

    document.addEventListener('click', (event) => {
        if (!langBtn.contains(event.target) && !langDropdown.contains(event.target)) {
            langDropdown.classList.remove('active-dropdown');
            btnArrow.classList.remove('active-icon');
        }
    });

    const applyTranslations = (lang) => {
        fetch(`/assets/translations/${lang}.json`)
            .then(res => res.json())
            .then((translations) => {
                document.querySelectorAll("[data-i18n]").forEach(el => {
                    const key = el.getAttribute("data-i18n");
                    const keys = key.split(".");
                    let value = translations;
                    keys.forEach(k => {
                        if (value && value[k] !== undefined) {
                            value = value[k];
                        }
                    });

                    if (typeof value === "string") {
                        el.textContent = value;
                    }
                });

                const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
                placeholders.forEach(el => {
                    const key = el.getAttribute("data-i18n-placeholder");
                    const keys = key.split(".");
                    let value = translations;

                    keys.forEach(k => {
                        if (value && value[k] !== undefined) {
                            value = value[k];
                        }
                    });

                    if (typeof value === "string") {
                        el.setAttribute("placeholder", value);
                    }
                });
            })
            .catch(err => console.error("Ошибка загрузки перевода:", err));
    };


    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedLang = option.dataset.lang;
            currentLang.textContent = selectedLang.toUpperCase();
            localStorage.setItem("site-lang", selectedLang);

            applyTranslations(selectedLang);
            currentLanguage = selectedLang;

            langDropdown.classList.remove('active-dropdown');
            btnArrow.classList.remove('active-icon');
        });
    });

    document.addEventListener('DOMContentLoaded', () => {
        const savedLang = localStorage.getItem("site-lang") || "en";
        if (savedLang && currentLang) {
            currentLang.textContent = savedLang.toUpperCase();
            applyTranslations(savedLang)
            currentLanguage = savedLang;
        }
    });

    window.addEventListener("pageshow", () => {
        const savedLang = localStorage.getItem("site-lang") || "en";
        const currentLangEl = document.querySelector(".current-lang");
        if (savedLang && currentLangEl) {
            currentLangEl.textContent = savedLang.toUpperCase();
            applyTranslations(savedLang);
            currentLanguage = savedLang;
        }
    });

};


languageFunction(
    ".header-btn",
    '.header-btn i',
    '.language-dropdown'
);
languageFunction(
    ".header-mobile-lang button",
    '.header-mobile-lang button i',
    '.language-mobile-dropdown'
);


const burgerMenuFunction = () => {
    const burgerBtn = document.querySelector(".header-mobile-burger");
    const burgerContent = document.querySelector(".header-mobile-inner");
    const body = document.body;
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active-burger');
        burgerContent.classList.toggle('active-mobile-inner');
        if (burgerContent.classList.contains('active-mobile-inner')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = 'inherit';
        }
    });
};

burgerMenuFunction();

const popupFunction = (showSpinner = false, showSuccess = false, showError = false) => {
    const modal = document.querySelector(".modal");
    const modalSpinner = document.querySelector(".modal-spinner");
    const modalSuccess = document.querySelector(".modal-success");
    const modalError = document.querySelector(".modal-error");
    const modalText = document.querySelector(".modal-text");
    const modalCloseBtn = document.querySelector(".modal-close-btn");

    modalSpinner.style.display = 'none';
    modalSuccess.style.display = 'none';
    modalError.style.display = 'none';
    modalText.textContent = '';


    if (showSpinner) {
        modal.style.display = 'flex';
        modalSpinner.style.display = 'block';
        modalText.textContent = currentLanguage === "en"
            ? '⏳ Form is submitting! Please wait...'
            : currentLanguage === "ru"
                ? '⏳ Форма отправляется! Пожалуйста, подождите...'
                : '⏳ Forma göndərilir! Zəhmət olmasa, gözləyin...';
    } else if (showSuccess) {
        modal.style.display = 'flex';
        modalSuccess.style.display = 'block';
        modalText.textContent = currentLanguage === "en"
            ? '✅ Form submitted successfully!'
            : currentLanguage === "ru"
                ? '✅ Форма успешно отправлена!'
                : '✅ Formф uğurla göndərildi!';
    } else if (showError) {
        modal.style.display = 'flex';
        modalError.style.display = 'block';
        modalText.textContent = currentLanguage === "en"
            ? '❌ Error: Could not submit form. Please try again.'
            : currentLanguage === "ru"
                ? '❌ Ошибка: Не удалось отправить форму. Пожалуйста, попробуйте снова.'
                : '❌ Xəta: Forma göndərilə bilmədi. Zəhmət olmasa, yenidən cəhd edin.';
    } else {
        modal.style.display = 'none';
    }

    modalCloseBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    modal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
};

const formValidation = () => {
    const form = document.querySelector('.contacts-form form');
    const nameInput = document.querySelector('#name');
    const nameErrorText = document.querySelector('.name-error');
    const mailInput = document.querySelector('#email');
    const mailErrorText = document.querySelector('.mail-error');
    const phoneInput = document.querySelector('#phone');
    const phoneErrorText = document.querySelector('.phone-error');
    const selectInput = document.querySelector('#interest');
    const selectErrorText = document.querySelector('.interest-error');
    const message = document.querySelector('#message');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+\d{1,3}[0-9]{7,}$/;

    if (form) {
        phoneInput.addEventListener('input', (event) => {
            let value = event.target.value.replace(/[^0-9+]/g, '');

            if (value.includes('+')) {
                value = '+' + value.replace(/\+/g, '');
            }

            event.target.value = value;
        });


        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            let isValid = true;

            if (nameInput.value.trim().length < 3) {
                nameInput.classList.add('input-error');
                nameErrorText.style.display = 'block';
                isValid = false;
            } else {
                nameInput.classList.remove('input-error');
                nameErrorText.style.display = 'none';
            }

            if (!emailRegex.test(mailInput.value.trim())) {
                mailInput.classList.add('input-error');
                mailErrorText.style.display = 'block';
                isValid = false;
            } else {
                mailInput.classList.remove('input-error');
                mailErrorText.style.display = 'none';
            }

            if (!phoneRegex.test(phoneInput.value.trim())) {
                phoneInput.classList.add('input-error');
                phoneErrorText.style.display = 'block';
                isValid = false;
            } else {
                phoneInput.classList.remove('input-error');
                phoneErrorText.style.display = 'none';
            }

            if (selectInput.value === "") {
                selectInput.classList.add('input-error');
                selectErrorText.style.display = 'block';
                isValid = false;
            } else {
                selectInput.classList.remove('input-error');
                selectErrorText.style.display = 'none';
            }

            if (!isValid) return;

            popupFunction(true, false, false);

            const formData = {
                name: nameInput.value,
                email: mailInput.value,
                phone: phoneInput.value,
                interest: selectInput.value,
                message: message.value === "" ? "No text message!": message.value,
                language: currentLanguage
            };

            try {
                const res = await fetch("https://api.imec-school.com/api/contact", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(formData),
                });

                if (!res.ok) {
                    throw new Error("Form sending error");
                }

                const result = await res.json();
                
                popupFunction(false, true, false);

                nameInput.value = "";
                mailInput.value = "";
                phoneInput.value = "";
                selectInput.value = "";
                message.value = "";

            } catch (error) {
                console.error(error.message);
                popupFunction(false, false, true);
            }
        });
    }
};

formValidation();

const imageBlur = () => {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        if (img.complete) {
            img.setAttribute('data-loaded', 'true');
        } else {
            img.addEventListener('load', () => {
                img.setAttribute('data-loaded', 'true');
            });
        }
    });
};

imageBlur();
