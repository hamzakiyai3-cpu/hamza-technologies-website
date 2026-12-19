document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('#contact form');

    if (!form) {
        console.error('Contact form not found.');
        return;
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        alert('Thank you for your message!');
        form.reset();
    });
});