import { AppError } from '../../../domain/errors/AppError.js';

export class ClockIn {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute({ userId, userName }) {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: process.env.TZ || 'Asia/Kolkata' });
    const existing = await this.attendanceRepository.findByUserAndDate(userId, today);

    if (existing) {
      throw new AppError('You have already clocked in today', 400);
    }

    return this.attendanceRepository.create({
      userId,
      userName,
      date: today,
      clockIn: new Date(),
    });
  }
}
