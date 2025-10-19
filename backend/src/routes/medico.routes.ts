import { Router } from 'express';
import { MedicoController } from '../controllers/medico.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();
const medicoController = new MedicoController();

router.use(authenticate);

router.get('/', medicoController.list);
router.post('/', authorize('ADMIN'), medicoController.create);
router.get('/:id', medicoController.getById);
router.get('/:id/agenda', medicoController.getAgenda);
router.put('/:id', authorize('ADMIN', 'MEDICO'), medicoController.update);
router.delete('/:id', authorize('ADMIN'), medicoController.delete);

export default router;
