/* =========================================================
   PROJETO IA'S MODERNAS — SCRIPT DA PÁGINA DE LOGIN
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const togglePassword = document.getElementById("togglePassword");
    const passwordInput = document.getElementById("password");
    const message = document.getElementById("loginMessage");

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", () => {
            const isPassword = passwordInput.type === "password";
            passwordInput.type = isPassword ? "text" : "password";
            const icon = togglePassword.querySelector("i");
            if (icon) {
                icon.className = isPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye";
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("username").value.trim();
            const password = passwordInput.value;

            if (!email || !email.includes("@")) {
                message.style.color = "#B91C1C";
                message.textContent = "Informe um endereço de e-mail válido.";
                return;
            }

            if (password.length < 6) {
                message.style.color = "#B91C1C";
                message.textContent = "A senha deve conter pelo menos 6 caracteres.";
                return;
            }

            message.style.color = "#15803D";
            message.textContent = "Login validado com sucesso! Redirecionando para o portal...";

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1200);
        });
    }
});
