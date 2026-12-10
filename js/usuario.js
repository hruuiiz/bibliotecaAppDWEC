export class Usuario {

    constructor(id , nombre , apellidos , correo , clave , rol , fechaAlta) {
        this.id = id;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.correo = correo;
        this.clave = clave;
        this.rol = rol;
        this.fechaAlta = fechaAlta;
    }

    esAdmin() {
        return this.rol == "admin";
    }

    nombreCompleto() {
        return `${this.nombre} ${this.apellidos}`;
    }

    comprobarCredenciales(correo, clave) {
        return this.correo == correo && this.clave == clave;
    }

    actualizarDatos(nombre, apellidos, correo, rol) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.correo = correo;
        this.rol = rol;
    }
    
}