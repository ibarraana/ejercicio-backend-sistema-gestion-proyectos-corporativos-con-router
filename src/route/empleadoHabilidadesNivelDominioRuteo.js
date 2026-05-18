import { Router } from "express"
import { EmpleadoHabilidadesNivelDominio } from '../models/index.js'

export const EmpleadoHabilidadesNivelDominioRoteu = Router();

EmpleadoHabilidadesNivelDominioRoteu.get('/', async (req, res) => {
    try {
        res.json(await EmpleadoHabilidadesNivelDominio.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});