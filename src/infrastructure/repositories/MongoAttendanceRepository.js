import { IAttendanceRepository } from '../../domain/repositories/IAttendanceRepository.js';
import { Attendance } from '../../domain/entities/Attendance.js';
import { AttendanceModel } from '../database/mongoose/models/AttendanceModel.js';

function toDomain(doc) {
  if (!doc) return null;
  return new Attendance({
    id: doc._id.toString(),
    userId: doc.userId.toString(),
    userName: doc.userName,
    date: doc.date,
    clockIn: doc.clockIn,
    clockOut: doc.clockOut,
    lunchStart: doc.lunchStart,
    lunchEnd: doc.lunchEnd,
    lunchMinutes: doc.lunchMinutes || 0,
    excessLunchMinutes: doc.excessLunchMinutes || 0,
    totalMinutes: doc.totalMinutes,
  });
}

export class MongoAttendanceRepository extends IAttendanceRepository {
  async findByUserAndDate(userId, date) {
    const doc = await AttendanceModel.findOne({ userId, date });
    return toDomain(doc);
  }

  async findByUser(userId) {
    const docs = await AttendanceModel.find({ userId }).sort({ date: -1, clockIn: -1 });
    return docs.map(toDomain);
  }

  async findAll() {
    const docs = await AttendanceModel.find().sort({ date: -1, clockIn: -1 });
    return docs.map(toDomain);
  }

  async create(data) {
    const doc = await AttendanceModel.create(data);
    return toDomain(doc);
  }

  async updateById(id, updates) {
    const doc = await AttendanceModel.findByIdAndUpdate(id, updates, { new: true });
    return toDomain(doc);
  }

  async updateClockOut(id, clockOut, totalMinutes) {
    const doc = await AttendanceModel.findByIdAndUpdate(
      id,
      { clockOut, totalMinutes },
      { new: true }
    );
    return toDomain(doc);
  }
}
