
$(function () {
    $('.btn-toggler-accordion').on('click', function (e) {
      e.preventDefault();
        let $hiddenItems = $('.accordion-item:hidden'); // все скрытые карточки

        if ($hiddenItems.length) {
            // показываем первые 3 скрытых карточки
            $hiddenItems.slice(0, 3).slideDown();
        } else {
            // если скрытых нет — скрываем кнопку
            $(this).hide();
        }
    });
});
$(function () {
    $('.btn-toggler-citys').on('click', function (e) {
      e.preventDefault();
        let $hiddenItems = $('.citys:hidden'); // все скрытые карточки

        if ($hiddenItems.length) {
            // показываем первые 3 скрытых карточки
            $hiddenItems.slice(0, 3).slideDown();
        } else {
            // если скрытых нет — скрываем кнопку
            $(this).hide();
        }
    });
});
