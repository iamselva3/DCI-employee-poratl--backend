import { Router } from 'express';

export function createAuthRoutes(authController, authMiddleware) {
  const router = Router();
  router.post('/login', authController.login);
  router.get('/login-config', authController.loginConfig);
  router.get('/me', authMiddleware, authController.me);
  return router;
}
