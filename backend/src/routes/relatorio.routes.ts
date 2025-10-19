import { Router } from 'express';
import { RelatorioController } from '../controllers/relatorio.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();
const relatorioController = new RelatorioController();

router.use(authenticate);
router.use(authorize('ADMIN', 'ATENDENTE', 'RECEPCAO'));

router.get('/ocupacao', relatorioController.getOcupacao);
router.get('/faturamento', relatorioController.getFaturamento);
router.get('/agendamentos', relatorioController.getAgendamentosPorPeriodo);

export default router;
