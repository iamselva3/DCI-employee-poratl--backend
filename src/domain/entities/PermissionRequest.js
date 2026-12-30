export const PERMISSION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

export class PermissionRequest {
  constructor({
    id,
    userId,
    userName,
    type,
    date,
    reason,
    status = PERMISSION_STATUS.PENDING,
    adminNote = '',
    reviewedBy = null,
    createdAt,
  }) {
    this.id = id;
    this.userId = userId;
    this.userName = userName;
    this.type = type;
    this.date = date;
    this.reason = reason;
    this.status = status;
    this.adminNote = adminNote;
    this.reviewedBy = reviewedBy;
    this.createdAt = createdAt;
  }
}
