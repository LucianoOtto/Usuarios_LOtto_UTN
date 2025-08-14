import fs from "fs/promises"
import { input } from "./utils.mjs"
import { Post } from "./models/posts.mjs"

const funciones = new Post()

while (true) {
    const fecha = new Date()

    console.log(`
        Elija una Opcion:
        1)Iniciar sesion
        2)Crear cuenta
        3)Salir
        `)

    const op = await input("opcion: ")

    if (op == 1) {
        const arr = []
        const col = await input("cantidad de columnas:")
        console.log(`Escriba las columnas de CSV`)
        for (let i = 0; i <= col - 1; i++) {
            const col1 = await input("columna :")
            arr.push(col1)
            console.log(arr)
            await input("")

        }
        const indicecsv = await input("Escriba el Indice del Archivo: ")
        await fs.writeFile(`./CSVS/${indicecsv}_${fecha.getFullYear()}-${fecha.getMonth()}-${fecha.getDate()}.csv`, `${arr.join("|")}\n`)

        console.log("ha sido creado el archivo.csv")

        // await fs.mkdir("csv")

    }

    if (op == 2) {
        console.log("--- Borrar Archivo ---");

        let archivoABorrar = await input("Indice del archivo a borrar: ")
        archivoABorrar += "_"
        const filesInDir = await fs.readdir("./CSVS")
        const aBorrar = filesInDir.startsWith(archivoABorrar)
        fs.unlink(aBorrar)
        console.log(` Archivo borrado`)

    }

    if(op == 3){
        break

    }


    console.log(`Que desea hacer?
        1)Crear Posts
        2)Eliminar Posts
        3)Ver Posts
        4)Salir
    `)
    const op2 = await input("opcion: ")

    if (op2 == 1) {
        const post = await input("Escriba el Post: ")
        await funciones.crearPost(post)
    }

}


