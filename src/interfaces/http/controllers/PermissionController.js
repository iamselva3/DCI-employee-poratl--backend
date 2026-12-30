export class PermissionController {
  constructor(
    applyPermissionUseCase,
    getPermissionsUseCase,
    reviewPermissionUseCase,
    assignPermissionUseCase
  ) {
    this.applyPermissionUseCase = applyPermissionUseCase;
    this.getPermissionsUseCase = getPermissionsUseCase;
    this.reviewPermissionUseCase = reviewPermissionUseCase;
    this.assignPermissionUseCase = assignPermissionUseCase;
  }

  apply = async (req, res, next) => {
    try {
      const permission = await this.applyPermissionUseCase.execute({
        userId: req.user.id,
        userName: req.user.name,
        type: req.body.type,
        date: req.body.date,
        hours: req.body.hours || '',
        reason: req.body.reason,
      });
      res.status(201).json({ permission });
    } catch (error) {
      next(error);
    }
  };

  list = async (req, res, next) => {
    try {
      const isAdmin = req.user.role === 'admin' && req.query.scope === 'all';
      const permissions = await this.getPermissionsUseCase.execute({
        userId: req.user.id,
        isAdmin,
      });
      res.json({ permissions });
    } catch (error) {
      next(error);
    }
  };

  review = async (req, res, next) => {
    try {
      const permission = await this.reviewPermissionUseCase.execute({
        permissionId: req.params.id,
        status: req.body.status,
        adminId: req.user.id,
        adminNote: req.body.adminNote || '',
      });
      res.json({ permission });
    } catch (error) {
      next(error);
    }
  };

  assignByAdmin = async (req, res, next) => {
    try {
      const permission = await this.assignPermissionUseCase.execute({
        employeeId: req.body.employeeId,
        type: req.body.type || 'Leave',
        date: req.body.date,
        hours: req.body.hours || '',
        reason: req.body.reason || '',
        adminId: req.user.id,
      });
      res.status(201).json({ permission });
    } catch (error) {
      next(error);
    }
  };
}
