import { Router } from 'express';
import { ExameController } from '../controllers/exame.controller';
import { authenticate, authorize } from '../middleware/auth';
import multer from 'multer';
import path from 'path';

const upload = multer({
  storage: multer.diskStorage({
    destination: 'uploads/exames/',
    filename: (req, file, cb) => {
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = /pdf|jpg|jpeg|png/;
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.test(ext) && allowed.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Tipo de arquivo não permitido'));
    }
  },
});

const router = Router();
const exameController = new ExameController();

router.use(authenticate);

router.get('/', exameController.list);
router.post('/', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO', 'MEDICO'), exameController.create);
router.get('/:id', exameController.getById);
router.post('/:id/resultado', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO'), upload.single('file'), exameController.uploadResultado);
router.get('/:id/resultado', exameController.getResultado);
router.put('/:id', authorize('ADMIN', 'ATENDENTE', 'RECEPCAO'), exameController.update);
router.delete('/:id', authorize('ADMIN'), exameController.delete);

export default router;
