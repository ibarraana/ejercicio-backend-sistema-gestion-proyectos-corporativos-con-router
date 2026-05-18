import { Router } from "express"
import { DepartamentoRouteo } from "./departamentosRuteo.js"
import { EmpleadosRuteo } from './empleadosRuteo.js'
import { HabilidadesRuteo } from "./habilidadesRuteo.js"
import { NivelDominioRutoe } from "./nivelDominioRuteo.js"
import { ProyectoRuteo } from "./proyectoRuteo.js"
import { RolesRutoe } from "./rolesRuteo.js"
import { TareasRutoe } from './tareasRuteo.js'
import { EmpleadoHabilidadesNivelDominioRoteu } from './empleadoHabilidadesNivelDominioRuteo.js'
import { EmpleadoProyectoRolesRotue } from './EmpleadoProyectoRolesRuteo.js'

const ruteo = Router()

// Profe para esto por motivos de tiempo solo hago GET para traer los datos nomas

ruteo.use('/departamentos', DepartamentoRouteo)
ruteo.use('/empleados', EmpleadosRuteo)
ruteo.use('/habilidades', HabilidadesRuteo)
ruteo.use('/niveldominio', NivelDominioRutoe)
ruteo.use('/proyecto', ProyectoRuteo)
ruteo.use('/roles', RolesRutoe)
ruteo.use('/tareas', TareasRutoe)
ruteo.use('/empleadohabilidadesniveldominio', EmpleadoHabilidadesNivelDominioRoteu)
ruteo.use('/empleadoproyectosroles', EmpleadoProyectoRolesRotue)

export default ruteo