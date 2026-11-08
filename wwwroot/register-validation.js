

const RegisterEmail = document.querySelector(".register-email");
const RegisterPassword = document.querySelector(".register-mailpass");
const RegisterForm = document.querySelector("#register-form");

const ForgottenForm = document.querySelector("#forgotten-form");
const ForgotEmail = document.querySelector(".forgotten-password-window").querySelector(".register-email");




RegisterForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const Email = RegisterEmail.value.trim();
    const Password = RegisterPassword.value;
    
    console.log("Registration submitted:", Email);


});


ForgottenForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const fEmail = ForgotEmail.value.trim();
    
    console.log("Revive req submitted:", fEmail);


});


      