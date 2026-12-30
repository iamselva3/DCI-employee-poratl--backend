import { Router } from 'express';
import { requireRole } from '../middlewares/roleMiddleware.js';

export function createPermissionRoutes(permissionController, authMiddleware) {
  const router = Router();
  router.use(authMiddleware);
  router.post('/', permissionController.apply);
  router.post('/assign', requireRole('admin'), permissionController.assignByAdmin);
  router.get('/', permissionController.list);
  router.patch('/:id/review', requireRole('admin'), permissionController.review);
  return router;
}
