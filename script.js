function isInViewport(element) {
    const elTop = $(element).offset().top;
    const elBottom = elTop + $(element).outerHeight();

    const viewportTop = $(window).scrollTop();
    const viewportBottom = viewportTop + $(window).height();

    return elBottom > viewportTop && elTop < viewportBottom;
}
$(window).on("scroll", function () {

    if (isInViewport('#sec_right_bottom')) {
        $('#sec_inner_4').addClass('active');
    } else {
        $('#sec_inner_4').removeClass('active');
    }
})