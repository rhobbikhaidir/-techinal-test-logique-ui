

$('.author-item').on('click', function() {
    const text = $(this).data('text');
    const name = $(this).data('name');
    const role = $(this).data('role');

    $('#testimonial-text, #author-name, #author-role').fadeOut(300, function() {
        $('#testimonial-text').text(text);
        $('#author-name').text(name);
        $('#author-role').text(role);
        $(this).fadeIn(300);
    });

    $('.author-item').removeClass('active');
    $(this).addClass('active');
});

$(document).ready(function() {
    
    $('#hamburger-icon').on('click', function() {
        $(this).toggleClass('active'); 
        $('#nav-menu').toggleClass('active'); 
    });

    $('.nav-links a').on('click', function() {
        $('#hamburger-icon').removeClass('active');
        $('#nav-menu').removeClass('active');
    });

    $(document).on('click', function(event) {
        if (!$(event.target).closest('header').length) {
            $('#hamburger-icon').removeClass('active');
            $('#nav-menu').removeClass('active');
        }
    });

});