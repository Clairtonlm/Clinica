import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import pacienteRoutes from './paciente.routes';
import medicoRoutes from './medico.routes';
import especialidadeRoutes from './especialidade.routes';
import agendamentoRoutes from './agendamento.routes';
import exameRoutes from './exame.routes';
import relatorioRoutes from './relatorio.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/pacientes', pacienteRoutes);
router.use('/medicos', medicoRoutes);
router.use('/especialidades', especialidadeRoutes);
router.use('/agendamentos', agendamentoRoutes);
router.use('/exames', exameRoutes);
router.use('/relatorios', relatorioRoutes);

export default router;
