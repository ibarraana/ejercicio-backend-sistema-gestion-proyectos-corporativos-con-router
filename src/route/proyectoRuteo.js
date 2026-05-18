import { Router } from "express"
import { Proyecto } from '../models/index.js'

export const ProyectoRuteo = Router();

ProyectoRuteo.get('/', async (req, res) => {
    try {
        res.json(await Proyecto.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});
