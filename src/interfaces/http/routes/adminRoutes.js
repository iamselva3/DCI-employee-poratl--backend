import { Router } from 'express';
import { requireRole } from '../middlewares/roleMiddleware.js';

export function createAdminRoutes(adminController, authMiddleware) {
  const router = Router();
  router.use(authMiddleware, requireRole('admin'));
  router.get('/employees', adminController.listEmployees);
  router.post('/employees', adminController.addEmployee);
  router.patch('/employees/:id', adminController.updateEmployee);
  router.delete('/employees/:id', adminController.deleteEmployee);
  router.get('/office-location', adminController.getOfficeLocation);
  router.put('/office-location', adminController.updateOfficeLocation);
  router.get('/payroll', adminController.getPayroll);
  router.post('/payroll/import', adminController.importPayroll);
  return router;
}
