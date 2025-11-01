import { Router } from 'express';
import multer from 'multer';
import {
  generateUsersHandler,
  batchImportUsers,
  getMyProfile,
  getUserByUsername,
} from '../controllers/userController';
import { authenticateJWT } from '../middlewares/auth.middleware';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

//  routes public
router.get('/generate', generateUsersHandler);
router.post('/batch', upload.single('file'), batchImportUsers);

//  routes protégées
router.get('/me', authenticateJWT, getMyProfile);
router.get('/:username', authenticateJWT, getUserByUsername);

export default router;
