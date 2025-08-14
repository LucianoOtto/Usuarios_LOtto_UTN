import { input } from "../utils.mjs";

export async function IniciarSesion() {
    while (true) {
        console.log("Iniciando sesión...");
        const usuario = await input("Usuario: ")
        const contrasena = await input("Contraseña:")

        
        if (usuario === "admin" && contrasena === "1234") {
            console.log("Inicio de sesión exitoso")
            break
        } else {
            console.log("Credenciales incorrectas, intente nuevamente")
        }
    }
}
