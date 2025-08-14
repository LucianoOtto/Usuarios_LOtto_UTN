import fs from 'fs/promises'

export class Usuario {
    static file = "usuarios.csv"
    static columns = ["ID","nombre", "apellido", "email", "Dni"]
    constructor(nombre, apellido, email, Dni, Id = null) {
        this.Id = Id
        this.nombre = nombre
        this.apellido = apellido
        this.email = email
        this.Dni = Dni
    }

    async save() {
        const contenido = await fs.readFile(this.constructor.file, "utf-8")
    }
    async #leer(){
        const contenido = await fs.readFile(this.constructor.file, "utf-8")
        const  datos = contenido.split("\n").slice(1)
        const datosfil = datos.filter((valor, indice)=>{
            if (indice !== 0) {
                return valor
            }
        })
        const datosIns = datosfil.map((valor)=>{
            const linea = valor.trim().split(";")
            const [id, nombre, apellido, email, Dni] = linea
            const usuario = new Usuario(nombre, apellido, email, Dni, id)
            return usuario
        })
        return datosIns
    }
    async validar() {

    
        if(!this.email.includes("@") && this.Dni.length !== 8) {
            return false
        }
        if (!Number(this.Dni)){
            return false

        }
       const datos = await this.#leer()
       const usuarioExistente = datos.filter((valor) =>{
           return valor.email === this.email && valor.Dni === this.Dni
       })
       if (usuarioExistente.length > 0) {
           throw new Error("El usuario ya está en uso")
       }

       console.log("El usuario es válido")
    }
}
