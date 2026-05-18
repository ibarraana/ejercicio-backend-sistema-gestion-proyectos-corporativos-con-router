import { Router } from "express"
import { EmpleadoProyectoRoles } from '../models/index.js'

export const EmpleadoProyectoRolesRotue = Router();

EmpleadoProyectoRolesRotue.get('/', async (req, res) => {
    try {
        res.json(await EmpleadoProyectoRoles.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});