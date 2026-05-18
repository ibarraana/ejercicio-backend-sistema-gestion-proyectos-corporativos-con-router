import { Router } from "express"
import { NivelDominio } from '../models/index.js'

export const NivelDominioRutoe = Router();

NivelDominioRutoe.get('/', async (req, res) => {
    try {
        res.json(await NivelDominio.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});