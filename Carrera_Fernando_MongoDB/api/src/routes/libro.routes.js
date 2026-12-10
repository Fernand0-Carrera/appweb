import { Router } from 'express';
import {
  listar,
  obtener,
  crear,
  actualizar,
  eliminar
} from '../controllers/libro.controller.js';

const router = Router();
router.get('/', listar);
router.get('/:codigo', obtener);
router.post('/', crear);
router.patch('/:codigo', actualizar);
router.delete('/:codigo', eliminar);

export default router;
