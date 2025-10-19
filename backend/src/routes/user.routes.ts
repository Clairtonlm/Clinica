import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();
const userController = new UserController();

router.use(authenticate);

router.get('/', authorize('ADMIN'), userController.list);
router.post('/', authorize('ADMIN'), userController.create);
router.get('/:id', userController.getById);
router.put('/:id', userController.update);
router.delete('/:id', authorize('ADMIN'), userController.delete);

export default router;
