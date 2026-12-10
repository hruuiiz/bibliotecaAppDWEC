export function textoAFecha(texto) {
    let partes = texto.split("-");
    return new Date(partes[0], partes[1] - 1 , partes[2] , 12);
}

export function fechaATexto(fecha) {
    let anio = fecha.getFullYear();
    let mes = fecha.getMonth() + 1;
    let dia = fecha.getDate();
    if (mes < 10) mes = "0" + mes;
    if (dia < 10) dia = "0" + dia;
    return `${anio}-${mes}-${dia}`;
}

export class Prestamo {

    constructor(id , idLibro , idUsuario , fechaPrestamo , fechaDevolucion , ampliado , devuelto) {
        this.id = id;
        this.idLibro = idLibro;
        this.idUsuario = idUsuario;
        this.fechaPrestamo = fechaPrestamo;
        this.fechaDevolucion = fechaDevolucion;
        this.ampliado = ampliado;
        this.devuelto = devuelto;
    }

    ampliar() {
        if (this.ampliado || this.devuelto) {
            return false;
        }
        let fecha = textoAFecha(this.fechaDevolucion);
        fecha.setTime(fecha.getTime() + (7 * 24 * 60 * 60 * 1000));
        this.fechaDevolucion = fechaATexto(fecha);
        this.ampliado = true;
        return true;
    }

    marcarDevuelto() {
        this.devuelto = true;
    }

    estaRetrasado() {
        let hoy = textoAFecha(fechaATexto(new Date()));
        let fechaLimite = textoAFecha(this.fechaDevolucion);
        return !this.devuelto && hoy > fechaLimite;
    }

    estado() {
        if (this.devuelto) {
            return "Devuelto";
        } else if (this.estaRetrasado()) {
            return "Retrasado";
        } else if (this.ampliado) {
            return "Ampliado";
        } else {
            return "En curso";
        }
    }
}