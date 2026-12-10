import { cargarDatosIniciales, obtenerUsuarios, guardarUsuarios, siguienteId } from "./datos.js";
import { Usuario } from "./usuario.js";
import { fechaATexto } from "./prestamo.js";

onload = () => {
    cargarDatosIniciales();
    document.getElementById("btnRegistrar").addEventListener("click", registrar);
    document.getElementById("nombre").addEventListener("keypress", evitarNumeros);
    document.getElementById("apellidos").addEventListener("keypress", evitarNumeros);
};

function evitarNumeros(evento) {
    let tecla = String.fromCharCode(evento.charCode);
    if (/^[0-9]$/.test(tecla)) {
        evento.preventDefault();
    }
}

function eliminarMensajesDeError() {
    [...document.getElementsByClassName("error")].forEach(elemento => elemento.remove());
}

function ponerError(idCaja, mensaje) {
    document.getElementById(idCaja).insertAdjacentHTML("afterend", `<span class='error'>${mensaje}</span>`);
}

function registrar() {
    eliminarMensajesDeError();
    let numeroErrores = 0;

    let nombre = document.getElementById("nombre").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let clave = document.getElementById("clave").value;
    let repetirClave = document.getElementById("repetirClave").value;

    let patronNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]{2,30}$/;
    let patronApellidos = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]{2,50}$/;
    let patronCorreo = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
    let patronClave = /(?=^.{9,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;

    let usuarios = obtenerUsuarios();

    if (!patronNombre.test(nombre)) {
        ponerError("nombre", "Solo letras (entre 2 y 30)");
        numeroErrores++;
    }
    if (!patronApellidos.test(apellidos)) {
        ponerError("apellidos", "Solo letras (entre 2 y 50)");
        numeroErrores++;
    }
    if (!patronCorreo.test(correo)) {
        ponerError("correo", "Correo no válido");
        numeroErrores++;
    } else if (usuarios.find(u => u.correo == correo) != undefined) {
        ponerError("correo", "Ya existe una cuenta con ese correo");
        numeroErrores++;
    }
    if (!patronClave.test(clave)) {
        ponerError("clave", "Mínimo 9 caracteres, una mayúscula, una minúscula y un número o símbolo");
        numeroErrores++;
    }
    if (clave != repetirClave) {
        ponerError("repetirClave", "Las contraseñas no coinciden");
        numeroErrores++;
    }

    if (numeroErrores == 0) {
        let nuevoUsuario = new Usuario(siguienteId(usuarios), nombre, apellidos, correo,
                                       clave, "usuario", fechaATexto(new Date()));
        usuarios.push(nuevoUsuario);
        guardarUsuarios(usuarios);

        document.getElementById("mensajeExito").className = "exito";
        setTimeout(() => {
            location.href = "login.html";
        }, 3000);
    }
}