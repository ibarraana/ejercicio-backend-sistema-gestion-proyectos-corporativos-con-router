import { Router } from "express"
import { Habilidades } from '../models/index.js'

export const HabilidadesRuteo = Router();

// Lo mismo que para departamentos, me trae los empleado poniendo /habilidades en el navegador
HabilidadesRuteo.get('/', async (req, res) => {
    try {
        // El metodo findAll trae toda la informacion de la base de datos
        res.json(await Habilidades.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});