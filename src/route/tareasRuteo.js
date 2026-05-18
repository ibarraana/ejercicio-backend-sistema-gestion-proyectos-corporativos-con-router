import { Router } from "express"
import { Tarea } from '../models/index.js'

export const TareasRutoe = Router();

TareasRutoe.get('/', async (req, res) => {
    try {
        res.json(await Tarea.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});