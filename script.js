document.querySelector('#showPassword').addEventListener('click', () => {
    let button = document.querySelector('#showPassword')
    let input = document.querySelector('#passwordField');


    if (button.classList.contains('bi-eye-fill')){
        button.classList.add('bi-eye-slash-fill');
        button.classList.remove('bi-eye-fill');
        input.setAttribute('type', 'text');
    }
    else {
        button.classList.add('bi-eye-fill');
        button.classList.remove('bi-eye-slash-fill')
        input.setAttribute('type', 'password');
    }

})