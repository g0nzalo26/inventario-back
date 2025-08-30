import express from 'express'
import userRoutes from '../routes/usuarios.js'


export class Server {

    constructor() {
        this.app = express()
        this.port = process.env.PORT



        // Rutas
        this.middlewares()
        this.routes()

    }

    routes() {

        this.app.use("/api/users", userRoutes)

    }

    middlewares() {
        this.app.use(express.json()); // necesario para leer JSON en req.body
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log('Servidor corriendo en puerto', this.port);
        });
    }



}


