import { AppError } from '../../../domain/errors/AppError.js';

export function createAuthMiddleware(tokenService) {
  return (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Authentication required', 401));
    }

    const token = authHeader.slice(7);
    try {
      const decoded = tokenService.verify(token);
      req.user = decoded;
      return next();
    } catch {
      return next(new AppError('Invalid or expired token', 401));
    }
  };
}
