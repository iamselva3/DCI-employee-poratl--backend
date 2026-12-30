import { AppError } from '../../../domain/errors/AppError.js';
import { PERMISSION_STATUS } from '../../../domain/entities/PermissionRequest.js';

export class ReviewPermission {
  constructor(permissionRepository) {
    this.permissionRepository = permissionRepository;
  }

  async execute({ permissionId, status, adminId, adminNote = '' }) {
    if (![PERMISSION_STATUS.APPROVED, PERMISSION_STATUS.REJECTED].includes(status)) {
      throw new AppError('Status must be approved or rejected', 400);
    }

    const existing = await this.permissionRepository.findById(permissionId);
    if (!existing) {
      throw new AppError('Permission request not found', 404);
    }

    return this.permissionRepository.updateStatus(permissionId, {
      status,
      adminNote: adminNote.trim(),
      reviewedBy: adminId,
    });
  }
}
