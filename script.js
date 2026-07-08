
let intentos = 0;

/* 🔐 FUNCIÓN PRINCIPAL */
function cambiarClave() {

    let nombre = document.getElementById("nombre").value;
    let nueva = document.getElementById("nueva").value;
    let confirmar = document.getElementById("confirmar").value;

    let resultado = document.getElementById("resultado");
    let intentosText = document.getElementById("intentos");

    // 🔥 SOLO LETRAS
    let soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

    if (!soloLetras.test(nombre)) {
        resultado.innerText = "⚠ Solo se permiten letras en el nombre";
        resultado.style.color = "#ff4d6d";
        return;
    }

    // 🔐 MENSAJE BASE
    if (intentos === 0) {
        resultado.innerText =
            "🔐 Su clave ha caducado. Por favor, introduzca su nueva clave";
        resultado.style.color = "#00e5ff";
    }

    // ❌ VACÍOS
    if (nueva === "" || confirmar === "") {
        resultado.innerText = "⚠ Complete todos los campos";
        resultado.style.color = "#ffb703";
        return;
    }

    // ✔ CORRECTO
    if (nueva === confirmar) {
        resultado.innerText = "✔ La clave se ha cambiado con éxito";
        resultado.style.color = "#00ffcc";

        intentos = 0;
        intentosText.innerText = "Intentos: 0 / 5";
        return;
    }

    // ❌ ERROR
    intentos++;

    if (intentos < 5) {
        resultado.innerText = "❌ Por favor, vuelva a introducir su clave";
        resultado.style.color = "#ffb703";
    } else {
        resultado.innerText = "🚫 Clave Incorrecta. Usuario Bloqueado";
        resultado.style.color = "#ff003c";

        document.querySelectorAll("input").forEach(i => i.disabled = true);
    }

    intentosText.innerText = "Intentos: " + intentos + " / 5";
}


/* ✨ MOSTRAR TARJETAS SIN BUG */
window.addEventListener("load", () => {
    document.querySelectorAll(".card").forEach(c => {
        c.style.opacity = "1";
        c.style.transform = "translateY(0)";
    });
});