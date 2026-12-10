import { Libro } from "./libro.js";
import { Prestamo } from "./prestamo.js";
import { Usuario } from "./usuario.js";

async function cargarJSON(clave , url) {
    if(!localStorage.getItem(clave)) {
        let respuesta = await fetch(url);
        let datos = await respuesta.json();
        localStorage.setItem(clave , JSON.stringify(datos));
    }
}

export async function cargarDatosIniciales() {
    await cargarJSON("libros", "../json/libros.json");
    await cargarJSON("usuarios", "../json/usuarios.json");
    await cargarJSON("prestamos", "../json/prestamos.json");
}

export function obtenerLibros() {
    let datos = JSON.parse(localStorage.getItem("libros"));
    return datos.map(l => new Libro(l.id, l.titulo, l.autor, l.genero, l.anio,
                                    l.sinopsis, l.imagen, l.disponible, l.fechaAlta));
}

export function guardarLibros(listaLibros) {
    localStorage.setItem("libros" , JSON.stringify(listaLibros));
}

export function obtenerUsuarios() {
    let datos = JSON.parse(localStorage.getItem("usuarios"));
    return datos.map(u => new Usuario(u.id, u.nombre, u.apellidos, u.correo,
                                      u.clave, u.rol, u.fechaAlta));
}

export function guardarUsuarios(listaUsuarios) {
    localStorage.setItem("usuarios" , JSON.stringify(listaUsuarios));
}

export function obtenerPrestamos() {
    let datos = JSON.parse(localStorage.getItem("prestamos"));
    return datos.map(p => new Prestamo(p.id, p.idLibro, p.idUsuario, p.fechaPrestamo,
                                       p.fechaDevolucion, p.ampliado, p.devuelto));
}

export function guardarPrestamos(listaPrestamos) {
    localStorage.setItem("prestamos" , JSON.stringify(listaPrestamos));
}

export function siguienteId(lista) {
    let mayor = 0;
    lista.forEach(elemento => {
        if (elemento.id > mayor) {
            mayor = elemento.id;
        }
    });
    return mayor + 1;
}

