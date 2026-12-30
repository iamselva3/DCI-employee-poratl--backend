import { Router } from 'express';

export function createAttendanceRoutes(attendanceController, authMiddleware) {
  const router = Router();
  router.use(authMiddleware);
  router.post('/clock-in', attendanceController.clockIn);
  router.post('/clock-out', attendanceController.clockOut);
  router.post('/lunch-start', attendanceController.startLunch);
  router.post('/lunch-end', attendanceController.endLunch);
  router.get('/', attendanceController.history);
  return router;
}
