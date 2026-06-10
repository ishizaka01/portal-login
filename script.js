const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    const tipo = senha.getAttribute("type");

    if(tipo === "password"){

        senha.setAttribute("type", "text");

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    }else{

        senha.setAttribute("type", "password");

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");
    }

});

form.addEventListener("submit", (event) => {

    event.preventDefault();

    if(email.value.trim() === "" ||
       senha.value.trim() === ""){

        mensagem.textContent =
            "Preencha todos os campos.";

        mensagem.className = "erro";

        return;
    }

    if(senha.value.length < 6){

        mensagem.textContent =
            "A senha deve ter no mínimo 6 caracteres.";

        mensagem.className = "erro";

        return;
    }

    mensagem.textContent =
        "Login realizado com sucesso!";

    mensagem.className = "sucesso";

});