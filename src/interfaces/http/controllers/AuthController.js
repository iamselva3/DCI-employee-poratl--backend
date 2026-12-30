export class AuthController {
  constructor(loginUserUseCase, userRepository) {
    this.loginUserUseCase = loginUserUseCase;
    this.userRepository = userRepository;
  }

  login = async (req, res, next) => {
    try {
      const result = await this.loginUserUseCase.execute(req.body);
      res.json(result);
    } catch (error) {
      next(error);
    }
  };

  me = async (req, res, next) => {
    try {
      const user = await this.userRepository.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.json({ user: user.toPublicJSON() });
    } catch (error) {
      return next(error);
    }
  };
}
