import { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import { User } from '../../domain/entities/User.js';
import { UserModel } from '../database/mongoose/models/UserModel.js';

function toDomain(doc) {
  if (!doc) return null;
  return new User({
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    passwordHash: doc.passwordHash,
    role: doc.role,
    department: doc.department,
    createdAt: doc.createdAt,
  });
}

export class MongoUserRepository extends IUserRepository {
  async findByEmail(email) {
    const doc = await UserModel.findOne({ email });
    return toDomain(doc);
  }

  async findById(id) {
    const doc = await UserModel.findById(id);
    return toDomain(doc);
  }

  async findAll() {
    const docs = await UserModel.find().sort({ createdAt: -1 });
    return docs.map(toDomain);
  }

  async create(userData) {
    const doc = await UserModel.create(userData);
    return toDomain(doc);
  }

  async updateById(id, updates) {
    const doc = await UserModel.findByIdAndUpdate(id, updates, { new: true });
    return toDomain(doc);
  }

  async deleteById(id) {
    await UserModel.findByIdAndDelete(id);
  }
}
