import { cargarDatosIniciales, obtenerUsuarios } from "./datos.js";
import { guardarCookie, recuperarCookie, borrarCookie } from "./cookies.js";

// Al cargar la página: cargamos los datos y preparamos los eventos
onload = () => {
    cargarDatosIniciales();
    rellenarCorreoRecordado();

    document.getElementById("btnEntrar").addEventListener("click", validarAcceso);
    document.getElementById("clave").addEventListener("keypress", pulsarEnter);
    document.getElementById("correo").addEventListener("focus", ocultarError);
    document.getElementById("clave").addEventListener("focus", ocultarError);
};

// Si hay una cookie con el correo recordado, lo escribe en la caja
function rellenarCorreoRecordado() {
    let correoGuardado = recuperarCookie("correoRecordado");
    if (correoGuardado != "") {
        document.getElementById("correo").value = correoGuardado;
        document.getElementById("recordar").checked = true;
    }
}

// Si se pulsa Enter en la caja de la contraseña, intenta entrar
function pulsarEnter(evento) {
    if (evento.charCode == 13) {
        validarAcceso();
    }
}

// Comprueba el correo y la clave y, si son correctos, entra en la aplicación
function validarAcceso() {
    let correo = document.getElementById("correo").value.trim();
    let clave = document.getElementById("clave").value;

    let usuario = obtenerUsuarios().find(u => u.comprobarCredenciales(correo, clave));

    if (usuario == undefined) {
        mostrarError();
    } else {
        // Guardamos quién ha entrado (se borra al cerrar la pestaña)
        sessionStorage.setItem("idUsuarioActivo", usuario.id);

        // Cookie para recordar el correo durante 30 días
        if (document.getElementById("recordar").checked) {
            guardarCookie("correoRecordado", correo, 30);
        } else {
            borrarCookie("correoRecordado");
        }

        // Cada tipo de usuario va a su página
        if (usuario.esAdmin()) {
            location.href = "prestamos.html";
        } else {
            location.href = "catalogo.html";
        }
    }
}

// Muestra el mensaje de error y pone las cajas en rojo
function mostrarError() {
    document.getElementById("error").className = "visible";
    document.getElementById("correo").classList.add("cajaError");
    document.getElementById("clave").classList.add("cajaError");
}

// Oculta el mensaje de error y quita el rojo de las cajas
function ocultarError() {
    document.getElementById("error").className = "oculto";
    document.getElementById("correo").classList.remove("cajaError");
    document.getElementById("clave").classList.remove("cajaError");
}