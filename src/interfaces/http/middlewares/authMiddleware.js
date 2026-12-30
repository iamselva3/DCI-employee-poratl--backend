import { AppError } from '../../../domain/errors/AppError.js';

export function createAuthMiddleware(tokenService, userRepository) {
  return async (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Authentication required', 401));
    }

    const token = authHeader.slice(7);
    try {
      const decoded = tokenService.verify(token);
      if (userRepository) {
        const user = await userRepository.findById(decoded.id);
        if (!user) {
          return next(new AppError('Account no longer exists', 401));
        }
        req.user = {
          id: user.id,
          role: user.role,
          email: user.email,
          name: user.name,
        };
      } else {
        req.user = decoded;
      }
      return next();
    } catch {
      return next(new AppError('Invalid or expired token', 401));
    }
  };
}
