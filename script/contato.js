// Validação de email
const formulario = document.getElementById("formContato");
const email = document.getElementById("email");
const erroEmail = document.getElementById("erroEmail");

formulario.addEventListener("submit", function(event) {

    // Impede o envio real do formulário
    event.preventDefault();

    const emailDigitado = email.value;

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Verifica o email
    if (!formatoEmail.test(emailDigitado)) {

        erroEmail.textContent = "Digite um email válido.";

        return;
    }

    // Email válido
    erroEmail.textContent = "";

    alert("Formulário enviado com sucesso!");

    // Limpa os campos
    formulario.reset();

});