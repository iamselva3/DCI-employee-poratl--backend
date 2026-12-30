import { AppError } from '../../../domain/errors/AppError.js';

export class ClockOut {
  constructor(attendanceRepository, officeSettingsRepository = null) {
    this.attendanceRepository = attendanceRepository;
    this.officeSettingsRepository = officeSettingsRepository;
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
    const rawDiffMs = clockOutTime.getTime() - new Date(existing.clockIn).getTime();
    const rawMinutes = Math.max(1, Math.round(rawDiffMs / 60000));

    let lunchEnd = existing.lunchEnd;
    let lunchMinutes = existing.lunchMinutes || 0;

    if (existing.lunchStart && !existing.lunchEnd) {
      lunchEnd = clockOutTime;
      const lunchDiffMs = clockOutTime.getTime() - new Date(existing.lunchStart).getTime();
      lunchMinutes = Math.max(1, Math.round(lunchDiffMs / 60000));
    }

    const settings = this.officeSettingsRepository
      ? await this.officeSettingsRepository.getSettings()
      : null;
    const limitMinutes = settings?.lunchBreakLimitMinutes ?? 30;
    const excessLunchMinutes = Math.max(0, lunchMinutes - limitMinutes);
    const totalMinutes = Math.max(0, rawMinutes - excessLunchMinutes);

    return this.attendanceRepository.updateById(existing.id, {
      clockOut: clockOutTime,
      ...(lunchEnd ? { lunchEnd } : {}),
      lunchMinutes,
      excessLunchMinutes,
      totalMinutes,
    });
  }
}
