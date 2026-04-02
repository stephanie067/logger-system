const username = document.querySelector('#username-login');
const password = document.querySelector('#password-login');
const button =document.querySelector('#button-login');

button.addEventListener('click', event => {
    event.preventDefault();

    const username_value = username.value;
    const password_value = password.value;

    if (
        username_value === '' ||
        password_value === ''
    ) {
        alert('Preencha todos os campos.');
        return;
    };

    if (
        username_value !== sessionStorage.getItem('username') ||
        username_value !== sessionStorage.getItem('password')
     ) {
        alert('Dados invalidos.');
        return;
    };
});