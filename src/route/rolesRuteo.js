import { Router } from "express"
import { Roles } from '../models/index.js'

export const RolesRutoe = Router();

RolesRutoe.get('/', async (req, res) => {
    try {
        res.json(await Roles.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});