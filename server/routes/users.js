import { Router } from 'express';
import { deleteProfile, directory, login, me, register, updateProfile } from '../controllers/users.js';
import { requireUser } from '../middleware/auth.js';

const router = Router();
router.post('/register', register);
router.post('/login', login);
router.get('/', requireUser, directory);
router.get('/me', requireUser, me);
router.patch('/me', requireUser, updateProfile);
router.delete('/me', requireUser, deleteProfile);
export default router;
