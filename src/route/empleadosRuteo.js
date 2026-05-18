import { Router } from "express"
import { Empleado } from '../models/index.js'

export const EmpleadosRuteo = Router();

// Lo mismo que para departamentos, me trae los empleado poniendo /empleados en el navegador
EmpleadosRuteo.get('/', async (req, res) => {
    try {
        // El metodo findAll trae toda la informacion de la base de datos
        res.json(await Empleado.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});