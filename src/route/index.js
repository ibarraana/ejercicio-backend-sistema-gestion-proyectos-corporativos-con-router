import { Router } from "express"
import { DepartamentoRouteo } from "./departamentosRuteo.js"
import { EmpleadosRuteo } from './empleadosRuteo.js'
import { HabilidadesRuteo } from "./habilidadesRuteo.js"
import { NivelDominioRutoe } from "./nivelDominioRuteo.js"
import { ProyectoRuteo } from "./proyectoRuteo.js"
import { RolesRutoe } from "./rolesRuteo.js"

const ruteo = Router()

ruteo.use('/departamentos', DepartamentoRouteo)
ruteo.use('/empleados', EmpleadosRuteo)
ruteo.use('/habilidades', HabilidadesRuteo)
ruteo.use('/niveldominio', NivelDominioRutoe)
ruteo.use('/proyecto', ProyectoRuteo)
ruteo.use('/roles', RolesRutoe)

export default ruteo