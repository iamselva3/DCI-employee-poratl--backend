export class AttendanceController {
  constructor(clockInUseCase, clockOutUseCase, getAttendanceHistoryUseCase) {
    this.clockInUseCase = clockInUseCase;
    this.clockOutUseCase = clockOutUseCase;
    this.getAttendanceHistoryUseCase = getAttendanceHistoryUseCase;
  }

  clockIn = async (req, res, next) => {
    try {
      const record = await this.clockInUseCase.execute({
        userId: req.user.id,
        userName: req.user.name,
      });
      res.status(201).json({ record });
    } catch (error) {
      next(error);
    }
  };

  clockOut = async (req, res, next) => {
    try {
      const record = await this.clockOutUseCase.execute({
        userId: req.user.id,
      });
      res.json({ record });
    } catch (error) {
      next(error);
    }
  };

  history = async (req, res, next) => {
    try {
      const isAdmin = req.user.role === 'admin' && req.query.scope === 'all';
      const records = await this.getAttendanceHistoryUseCase.execute({
        userId: req.user.id,
        isAdmin,
      });
      res.json({ records });
    } catch (error) {
      next(error);
    }
  };
}
