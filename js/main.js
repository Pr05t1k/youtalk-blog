document.addEventListener('DOMContentLoaded', function() {
    // ===== Мобильное меню =====
    const burger = document.querySelector('.header__burger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.mobile-menu__close');

    if (burger && mobileMenu) {
        burger.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        closeBtn.addEventListener('click', function() {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Закрытие при клике на фон
        mobileMenu.addEventListener('click', function(e) {
            if (e.target === this) {
                burger.classList.remove('active');
                this.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // ===== Теги/фильтры =====
    const tags = document.querySelectorAll('.tags__item');
    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            tags.forEach(t => t.classList.remove('tags__item--active'));
            this.classList.add('tags__item--active');
        });
    });

    // ===== Бургер-анимация =====
    const burgerLines = document.querySelectorAll('.header__burger span');
    if (burger) {
        burger.addEventListener('click', function() {
            this.classList.toggle('active');
            if (this.classList.contains('active')) {
                burgerLines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                burgerLines[1].style.opacity = '0';
                burgerLines[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                burgerLines[0].style.transform = 'none';
                burgerLines[1].style.opacity = '1';
                burgerLines[2].style.transform = 'none';
            }
        });
    }
});