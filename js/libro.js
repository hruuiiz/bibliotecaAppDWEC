export class Libro {

    constructor(id , titulo , autor , genero , anio , sinopsis , imagen , disponible = true , fechaAlta) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
        this.anio = anio;
        this.sinopsis = sinopsis;
        this.imagen = imagen;
        this.disponible = disponible;
        this.fechaAlta = fechaAlta;
    }

    prestar() {
        this.disponible = false;
    }

    devolver() {
        this.disponible = true;
    }

    coincideConBusqueda(texto) {
        let textoMinusculas = texto.toLowerCase();
        return this.titulo.toLowerCase().includes(textoMinusculas) ||
               this.autor.toLowerCase().includes(textoMinusculas);
    }

    actualizarDatos(titulo , autor , genero , anio , sinopsis , imagen) {
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
        this.anio = anio;
        this.sinopsis = sinopsis;
        this.imagen = imagen;
    }

}