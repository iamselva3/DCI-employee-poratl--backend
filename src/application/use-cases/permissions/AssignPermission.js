import { AppError } from '../../../domain/errors/AppError.js';
import { PERMISSION_STATUS } from '../../../domain/entities/PermissionRequest.js';

export class AssignPermission {
  constructor(permissionRepository, userRepository) {
    this.permissionRepository = permissionRepository;
    this.userRepository = userRepository;
  }

  async execute({ employeeId, type = 'Leave', date, hours = '', reason = '', adminId }) {
    if (!employeeId || !date) {
      throw new AppError('Employee and date are required', 400);
    }

    const employee = await this.userRepository.findById(employeeId);
    if (!employee) {
      throw new AppError('Employee not found', 404);
    }

    return this.permissionRepository.create({
      userId: employee.id,
      userName: employee.name,
      type,
      date,
      hours: hours?.trim() || '',
      reason: reason?.trim() || 'Assigned by Admin',
      status: PERMISSION_STATUS.APPROVED,
      adminNote: 'Assigned by Admin',
      reviewedBy: adminId,
    });
  }
}
