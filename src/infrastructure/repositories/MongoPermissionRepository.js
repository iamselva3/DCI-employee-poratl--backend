import { IPermissionRepository } from '../../domain/repositories/IPermissionRepository.js';
import { PermissionRequest } from '../../domain/entities/PermissionRequest.js';
import { PermissionModel } from '../database/mongoose/models/PermissionModel.js';

function toDomain(doc) {
  if (!doc) return null;
  return new PermissionRequest({
    id: doc._id.toString(),
    userId: doc.userId.toString(),
    userName: doc.userName,
    type: doc.type,
    date: doc.date,
    hours: doc.hours || '',
    reason: doc.reason,
    status: doc.status,
    adminNote: doc.adminNote,
    reviewedBy: doc.reviewedBy ? doc.reviewedBy.toString() : null,
    createdAt: doc.createdAt,
  });
}

export class MongoPermissionRepository extends IPermissionRepository {
  async create(data) {
    const doc = await PermissionModel.create(data);
    return toDomain(doc);
  }

  async findByUser(userId) {
    const docs = await PermissionModel.find({ userId }).sort({ createdAt: -1 });
    return docs.map(toDomain);
  }

  async findAll() {
    const docs = await PermissionModel.find().sort({ createdAt: -1 });
    return docs.map(toDomain);
  }

  async findById(id) {
    const doc = await PermissionModel.findById(id);
    return toDomain(doc);
  }

  async updateStatus(id, updates) {
    const doc = await PermissionModel.findByIdAndUpdate(id, updates, { new: true });
    return toDomain(doc);
  }
}
