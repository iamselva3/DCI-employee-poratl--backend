import { AppError } from '../../../domain/errors/AppError.js';

export class ClockOut {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute({ userId }) {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: process.env.TZ || 'Asia/Kolkata' });
    const existing = await this.attendanceRepository.findByUserAndDate(userId, today);

    if (!existing) {
      throw new AppError('You have not clocked in today', 400);
    }
    if (existing.isClockedOut()) {
      throw new AppError('You have already clocked out today', 400);
    }

    const clockOutTime = new Date();
    const diffMs = clockOutTime.getTime() - new Date(existing.clockIn).getTime();
    const totalMinutes = Math.max(1, Math.round(diffMs / 60000));

    return this.attendanceRepository.updateClockOut(existing.id, clockOutTime, totalMinutes);
  }
}
