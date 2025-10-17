import { Router } from 'express';
import * as userController from '../controllers/userController';
import { requireAuth, requireRoles } from '../middlewares/auth';

const router = Router();

router.get('/', requireAuth, userController.search);
router.post('/', requireAuth, requireRoles('admin'), userController.create);
router.get('/:id', requireAuth, userController.getById);
router.put('/:id', requireAuth, userController.update);
router.delete('/:id', requireAuth, requireRoles('admin'), userController.remove);

export default router;
