import express from 'express';
import cors from 'cors'
import morgan from 'morgan'

// Aqui traigo el ruteo
import ruteo from './route/index.js'

const app = express()

app.use(cors())          // Permite que React se conecte
app.use(morgan('dev'))    // Muestra: GET /products 200 en consola
app.use(express.json())   // Entiende los objetos JSON que enviamos

// Aqui hago el ruteo para que se muestre
// Ingresando al navegador de esta forma profe
// http://localhost:3000/api/departamentos
// http://localhost:3000/api/empleados
// http://localhost:3000/api/niveldominio
app.use('/api', ruteo)

export default app