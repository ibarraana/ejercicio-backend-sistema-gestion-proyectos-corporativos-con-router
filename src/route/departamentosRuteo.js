import { Router } from "express"
import { Departamento } from '../models/index.js'

export const DepartamentoRouteo = Router();

// Esto es para traer en formato json la informacion que haya en la base de datos
// En el navegador pongo en la url /departamentos y me trae datos de departamentos de esta forma
DepartamentoRouteo.get('/', async (req, res) => {
    try {
        // El metodo findAll trae toda la informacion de la base de datos
        res.json(await Departamento.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});
