import { AppError } from '../../../domain/errors/AppError.js';

export class EndLunch {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute({ userId }) {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: process.env.TZ || 'Asia/Kolkata' });
    const existing = await this.attendanceRepository.findByUserAndDate(userId, today);

    if (!existing || !existing.lunchStart) {
      throw new AppError('Lunch break has not been started today', 400);
    }
    if (existing.lunchEnd) {
      throw new AppError('Lunch break has already ended today', 400);
    }

    const lunchEndTime = new Date();
    const diffMs = lunchEndTime.getTime() - new Date(existing.lunchStart).getTime();
    const lunchMinutes = Math.max(1, Math.round(diffMs / 60000));

    return this.attendanceRepository.updateById(existing.id, {
      lunchEnd: lunchEndTime,
      lunchMinutes,
    });
  }
}
