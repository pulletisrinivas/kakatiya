function showMenu(menuId) {

    document.querySelectorAll('.menu').forEach(menu => {
        menu.classList.remove('active');
    });

    document.querySelectorAll('.tabs button').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(menuId).classList.add('active');

    event.target.classList.add('active');
}