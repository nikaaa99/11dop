$(document).ready(function () {

    // 1. Плавное изменение прозрачности карточек технологий
    $(".technology-card").hover(
        function () {
            $(this).stop().animate({
                opacity: 0.85
            }, 200);
        },
        function () {
            $(this).stop().animate({
                opacity: 1
            }, 200);
        }
    );

    // 2. Подсветка пунктов меню при наведении
    $(".nav a").hover(
        function () {
            $(this).stop().animate({
                opacity: 0.7
            }, 150);
        },
        function () {
            $(this).stop().animate({
                opacity: 1
            }, 150);
        }
    );

    // 3. Плавное появление карточек при загрузке страницы
    $(".technology-card").hide().fadeIn(800);

});