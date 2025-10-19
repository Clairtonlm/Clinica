import { Router } from 'express';
import { PacienteController } from '../controllers/paciente.controller';
import { authenticate, authorize } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();
const pacienteController = new PacienteController();

// Todas as rotas requerem autenticação
router.use(authenticate);

router.get('/', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO', 'MEDICO'), pacienteController.list);
router.post('/', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO'), [
  body('nome').notEmpty().trim(),
  body('cpf').notEmpty().matches(/^\d{11}$/),
  body('nascimento').isISO8601(),
  body('celular').notEmpty(),
  body('email').optional().isEmail(),
], pacienteController.create);
router.get('/:id', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO', 'MEDICO'), pacienteController.getById);
router.put('/:id', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO'), pacienteController.update);
router.delete('/:id', authorize('ADMIN'), pacienteController.delete);

export default router;
