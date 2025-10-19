import { Router } from 'express';
import { AgendamentoController } from '../controllers/agendamento.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();
const agendamentoController = new AgendamentoController();

router.use(authenticate);

router.get('/', agendamentoController.list);
router.post('/', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO', 'PACIENTE'), agendamentoController.create);
router.get('/:id', agendamentoController.getById);
router.put('/:id', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO'), agendamentoController.update);
router.put('/:id/status', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO', 'MEDICO'), agendamentoController.updateStatus);
router.delete('/:id', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO', 'PACIENTE'), agendamentoController.cancel);

export default router;
