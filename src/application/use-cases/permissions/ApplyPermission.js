import { AppError } from '../../../domain/errors/AppError.js';
import { PERMISSION_STATUS } from '../../../domain/entities/PermissionRequest.js';

export class ApplyPermission {
  constructor(permissionRepository) {
    this.permissionRepository = permissionRepository;
  }

  async execute({ userId, userName, type, date, hours = '', reason }) {
    if (!type || !date || !reason?.trim()) {
      throw new AppError('Permission type, date, and reason are required', 400);
    }

    return this.permissionRepository.create({
      userId,
      userName,
      type,
      date,
      hours: hours?.trim() || '',
      reason: reason.trim(),
      status: PERMISSION_STATUS.PENDING,
    });
  }
}
