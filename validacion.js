let intentos = 0;
const maxIntentos = 3;
const tiempoBloqueo = 30;

const formulario = document.getElementById("formulario");
const usuario = document.getElementById("usuario");
const password = document.getElementById("password");

const mensaje = document.getElementById("mensaje");
const mensajePassword = document.getElementById("mensajePassword");
const mensajeGeneral = document.getElementById("mensajeGeneral");

const btnEnviar = document.getElementById("btnEnviar");
const contador = document.getElementById("contador");
const togglePassword = document.getElementById("togglePassword");



usuario.addEventListener("input", function () {

    const longitud = usuario.value.length;

    mensaje.textContent = longitud + " / 3 caracteres mínimos";
    mensaje.style.color = longitud < 3 ? "red" : "green";
});


password.addEventListener("input", function () {

    const longitud = password.value.length;

    contador.textContent = longitud + " / 10 caracteres";
    contador.style.color = longitud < 10 ? "red" : "green";
});



togglePassword.addEventListener("click", function () {

    const esPassword = password.type === "password";

    password.type = esPassword ? "text" : "password";
    togglePassword.textContent = esPassword ? "Ocultar" : "Mostrar";
});



formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    mensajeGeneral.textContent = "";

    const usuarioValido = usuario.value.trim().length >= 3;
    const passwordValido = password.value.trim().length >= 10;

    
    if (!usuarioValido) {

        mensaje.style.color = "red";
        mensaje.textContent = "El usuario debe tener mínimo 3 caracteres.";
        return;
    }

    if (!passwordValido) {

        intentos++;

        mensajePassword.style.color = "red";
        mensajePassword.textContent =
            "Contraseña inválida. Intentos restantes: " + (maxIntentos - intentos);

        if (intentos >= maxIntentos) {
            bloquearFormulario();
        }

        return;
    }

    mensajeGeneral.style.color = "green";
    mensajeGeneral.textContent = "Formulario enviado correctamente ✔";

    formulario.reset();

    mensaje.textContent = "";
    mensajePassword.textContent = "";
    contador.textContent = "0 / 10 caracteres";
    contador.style.color = "gray";

    intentos = 0;
});



function bloquearFormulario() {

    let tiempoRestante = tiempoBloqueo;

    usuario.disabled = true;
    password.disabled = true;
    btnEnviar.disabled = true;
    togglePassword.disabled = true;

    const intervalo = setInterval(function () {

        mensajeGeneral.style.color = "red";
        mensajeGeneral.textContent =
            "Demasiados intentos. Espera " + tiempoRestante + " segundos.";

        tiempoRestante--;

        if (tiempoRestante < 0) {

            clearInterval(intervalo);

            usuario.disabled = false;
            password.disabled = false;
            btnEnviar.disabled = false;
            togglePassword.disabled = false;

            mensajeGeneral.style.color = "black";
            mensajeGeneral.textContent = "Puedes intentarlo nuevamente.";

            intentos = 0;
        }

    }, 1000);
}
