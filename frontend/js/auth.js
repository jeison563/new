const AUTH_LOGIN = "http://localhost:3000/api/auth/login";
const AUTH_REGISTER = "http://localhost:3000/api/auth/register";

document.getElementById("loginForm")
    ?.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        const response = await fetch(AUTH_LOGIN, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            localStorage.setItem("token", data.token);
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("error").innerText = data.error || "Error de login";
        }
    });

document.getElementById("registerForm")
    ?.addEventListener("submit", async (e) => {
        e.preventDefault();

        const regError = document.getElementById("regError");
        const regOk = document.getElementById("regOk");
        regError.textContent = "";
        regOk.textContent = "";

        const username = document.getElementById("regUsername").value.trim();
        const password = document.getElementById("regPassword").value;
        const password2 = document.getElementById("regPassword2").value;

        if (password !== password2) {
            regError.textContent = "Las contraseñas no coinciden";
            return;
        }

        const response = await fetch(AUTH_REGISTER, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            regOk.textContent = data.message || "Usuario creado correctamente. Ya puedes iniciar sesión.";
            document.getElementById("registerForm").reset();
        } else {
            regError.textContent = data.error || "Error registrando usuario";
        }
    });