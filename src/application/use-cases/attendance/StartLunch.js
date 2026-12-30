import { AppError } from '../../../domain/errors/AppError.js';

export class StartLunch {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute({ userId }) {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: process.env.TZ || 'Asia/Kolkata' });
    const existing = await this.attendanceRepository.findByUserAndDate(userId, today);

    if (!existing) {
      throw new AppError('Please clock in first before starting lunch break', 400);
    }
    if (existing.isClockedOut()) {
      throw new AppError('You have already clocked out today', 400);
    }
    if (existing.lunchStart) {
      throw new AppError('Lunch break has already been started today', 400);
    }

    return this.attendanceRepository.updateById(existing.id, {
      lunchStart: new Date(),
    });
  }
}
