import { cargarDatosIniciales, obtenerLibros, obtenerUsuarios, obtenerPrestamos } from "./datos.js";

// Esperamos a que se carguen los datos y después los probamos
cargarDatosIniciales().then(() => {
    let libros = obtenerLibros();
    console.log("Libros cargados:", libros.length);
    console.log("Tercer libro:", libros[2].titulo);
    console.log("¿Coincide con 'dune'?", libros[2].coincideConBusqueda("dune"));

    let usuarios = obtenerUsuarios();
    console.log("Primer usuario:", usuarios[0].nombreCompleto());

    let prestamos = obtenerPrestamos();
    console.log("Estado del primer préstamo:", prestamos[0].estado());
});