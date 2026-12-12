const headermenu = document.querySelector('.header-menu');
const menu = document.querySelector('.header-nav');
const menulinks = menu ? menu.querySelectorAll('.header-link') : [];

function closeMenu() {
    if (!headermenu || !menu) {
        return;
    }
    headermenu.classList.remove('header-menu--active');
    menu.classList.remove('header-nav--active');
    document.body.classList.remove('stop-scroll');
    headermenu.setAttribute('aria-expanded', 'false');
}

if (headermenu && menu) {
    headermenu.addEventListener('click',
        function() {
            const isOpen = menu.classList.toggle('header-nav--active');
            headermenu.classList.toggle('header-menu--active', isOpen);
            headermenu.setAttribute('aria-expanded', String(isOpen));
            document.body.classList.toggle('stop-scroll', isOpen);
        });

    menulinks.forEach(function(el) {
        el.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });
}
