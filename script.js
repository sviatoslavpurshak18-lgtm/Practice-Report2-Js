const MOBILE_BREAKPOINT = 768;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function handleScroll() {
    const header = document.querySelector('#header');
    const goTopBtn = document.querySelector('#goTop');

    const update = () => {
        header?.classList.toggle(
            'header--scrolled',
            window.scrollY > 10
        );

        goTopBtn?.classList.toggle(
            'go-top--visible',
            window.scrollY > window.innerHeight
        );
    };

    window.addEventListener('scroll', update, {
        passive: true,
    });

    goTopBtn?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    });

    update();
}

function createSlider() {
    new Swiper('.reviews__slider', {
        slidesPerView: 1,
        spaceBetween: 24,

        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },

        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        },
    });
}

function handleCookies() {
    const bar = document.querySelector('#cookieBar');
    const key = 'cookie_consent';

    const close = decision => {
        localStorage.setItem(key, decision);
        bar?.classList.add('cookie-bar--hidden');
    };

    if (localStorage.getItem(key)) {
        bar?.classList.add('cookie-bar--hidden');
    }

    document
        .querySelector('#cookieAccept')
        ?.addEventListener('click', () => close('accepted'));

    document
        .querySelector('#cookieDecline')
        ?.addEventListener('click', () => close('declined'));
}

function handleMenu() {
    const burger = document.querySelector('#burgerBtn');
    const menu = document.querySelector('#mobileMenu');
    const overlay = document.querySelector('#menuOverlay');

    const toggle = open => {
        menu?.classList.toggle('mobile-menu--open', open);
        overlay?.classList.toggle(
            'mobile-menu__overlay--visible',
            open
        );

        burger?.classList.toggle(
            'header__burger--open',
            open
        );

        document.body.style.overflow = open
            ? 'hidden'
            : '';
    };

    burger?.addEventListener('click', () => {
        toggle(
            !menu?.classList.contains(
                'mobile-menu--open'
            )
        );
    });

    overlay?.addEventListener('click', () => toggle(false));

    menu
        ?.querySelectorAll('.mobile-menu__nav-link')
        .forEach(link => {
            link.addEventListener('click', () =>
                toggle(false)
            );
        });
}

function handleAnimations() {
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12,
        }
    );

    document
        .querySelectorAll('.anim')
        .forEach((element, index) => {
            element.style.transitionDelay =
                `${(index % 4) * 0.08}s`;

            observer.observe(element);
        });
}

function handleModal() {
    const modal = document.querySelector('#modal');
    const overlay = document.querySelector('#modalOverlay');
    const closeBtn = document.querySelector('#modalClose');

    const open = () => {
        modal?.classList.add('modal--open');
        document.body.style.overflow = 'hidden';
    };

    const close = () => {
        modal?.classList.remove('modal--open');
        document.body.style.overflow = '';
    };

    [
        '#openModal',
        '#openModalHero',
        '#openModalMobile',
        '#openModalCta',
    ].forEach(selector => {
        document
            .querySelector(selector)
            ?.addEventListener('click', open);
    });

    closeBtn?.addEventListener('click', close);
    overlay?.addEventListener('click', close);

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            close();
        }
    });

    return { close };
}

function handleForm(closeModal) {
    const form = document.querySelector('#contactForm');
    const success = document.querySelector('#formSuccess');

    const validate = (field, error, valid) => {
        field.classList.toggle(
            'modal-form__input--error',
            !valid
        );

        error.classList.toggle(
            'modal-form__error--visible',
            !valid
        );

        return valid;
    };

    form?.addEventListener('submit', event => {
        event.preventDefault();

        const name = document.querySelector('#fieldName');
        const email = document.querySelector('#fieldEmail');

        const errName = document.querySelector('#errName');
        const errEmail = document.querySelector('#errEmail');

        const nameValid = validate(
            name,
            errName,
            Boolean(name.value.trim())
        );

        const emailValid = validate(
            email,
            errEmail,
            EMAIL_REGEX.test(email.value)
        );

        if (!nameValid || !emailValid) {
            return;
        }

        document.querySelector(
            '#modalFormWrap'
        ).style.display = 'none';

        success?.classList.add(
            'modal-form__success--visible'
        );

        setTimeout(closeModal, 3000);
    });
}

function handleTheme() {
    const button = document.querySelector('#themeToggle');
    const html = document.documentElement;

    const apply = theme => {
        html.setAttribute('data-theme', theme);

        if (button) {
            button.textContent =
                theme === 'dark' ? '☀️' : '🌙';
        }

        localStorage.setItem('theme', theme);
    };

    apply(localStorage.getItem('theme') || 'light');

    button?.addEventListener('click', () => {
        apply(
            html.getAttribute('data-theme') === 'dark'
                ? 'light'
                : 'dark'
        );
    });
}

function handleAccordions() {
    const update = () => {
        const mobile =
            window.innerWidth <= MOBILE_BREAKPOINT;

        document
            .querySelectorAll('[data-accordion]')
            .forEach(card => {
                const head = card.querySelector(
                    '.service-card__head, .portfolio-item__head'
                );

                const body = card.querySelector(
                    '.service-card__body, .portfolio-item__body'
                );

                if (!head || !body) return;

                const service =
                    card.classList.contains(
                        'service-card'
                    );

                const openClass = service
                    ? 'service-card--open'
                    : 'portfolio-item--open';

                const collapsedClass = service
                    ? 'service-card__body--collapsed'
                    : 'portfolio-item__body--collapsed';

                if (!head.dataset.listener) {
                    head.dataset.listener = 'true';

                    head.addEventListener('click', () => {
                        if (
                            window.innerWidth >
                            MOBILE_BREAKPOINT
                        ) {
                            return;
                        }

                        const open =
                            card.classList.contains(
                                openClass
                            );

                        card.classList.toggle(
                            openClass,
                            !open
                        );

                        body.classList.toggle(
                            collapsedClass,
                            open
                        );

                        head.setAttribute(
                            'aria-expanded',
                            String(!open)
                        );
                    });
                }

                if (mobile) {
                    const open =
                        card.classList.contains(
                            openClass
                        );

                    body.classList.toggle(
                        collapsedClass,
                        !open
                    );

                    head.style.pointerEvents =
                        'auto';

                    head.setAttribute(
                        'aria-expanded',
                        String(open)
                    );

                    return;
                }

                body.classList.remove(
                    collapsedClass
                );

                card.classList.remove(openClass);

                head.style.pointerEvents = 'none';

                head.setAttribute(
                    'aria-expanded',
                    'true'
                );
            });
    };

    let timer;

    update();

    window.addEventListener('resize', () => {
        clearTimeout(timer);
        timer = setTimeout(update, 150);
    });
}

handleScroll();
createSlider();
handleCookies();
handleMenu();
handleAnimations();

const { close } = handleModal();

handleForm(close);
handleTheme();
handleAccordions();