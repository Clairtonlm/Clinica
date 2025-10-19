import { Router } from 'express';
import { EspecialidadeController } from '../controllers/especialidade.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();
const especialidadeController = new EspecialidadeController();

router.use(authenticate);

router.get('/', especialidadeController.list);
router.post('/', authorize('ADMIN'), especialidadeController.create);
router.get('/:id', especialidadeController.getById);
router.put('/:id', authorize('ADMIN'), especialidadeController.update);
router.delete('/:id', authorize('ADMIN'), especialidadeController.delete);

export default router;
