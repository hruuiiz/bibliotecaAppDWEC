export function guardarCookie(nombre , valor , dias) {
    let fecha = new Date();
    fecha.setTime(fecha.getTime() + (dias * 24 * 60 * 60 * 1000));
    document.cookie = `${nombre}=${valor};expires=${fecha.toUTCString()}`;
}

export function recuperarCookie(nombreCookiePedida) {
    let listaCookies = document.cookie.dpli(";");
    let retorno = "";
    listaCookies.forEach(cookie => {
        let nombreCookie = cookie.split("=")[0].trim();
        if (nombreCookie == nombreCookiePedida) {
            retorno = cookie.split("=")[1].trim();
        }
    });
    return retorno;
}

export function borrarCookie(nombre) {
    guardarCookie(nombre , "" , -1);
}