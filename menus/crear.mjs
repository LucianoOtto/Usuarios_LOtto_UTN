import { input } from "../utils.mjs"
import { Usuario } from "../models/usuarios.mjs"

export async function CrearUsuario() {
    console.log("--- Crear Cuenta ---");
    const nombre = await input("Nombre: ")
    const apellido = await input("Apellido: ")
    const email = await input("Email: ")
    const Dni = await input("DNI: ")

    const usuario = new Usuario(nombre, apellido, email, Dni)

    await usuario.validar()
    
    await usuario.save()

    console.log(usuario)
    await input("...")
}
