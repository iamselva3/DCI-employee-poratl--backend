import { AppError } from '../../../domain/errors/AppError.js';

export class UpdateOfficeLocation {
  constructor(officeSettingsRepository) {
    this.officeSettingsRepository = officeSettingsRepository;
  }

  async execute({
    enabled = false,
    officeName = 'Main Office',
    latitude = 0,
    longitude = 0,
    radiusMeters = 100,
    lunchBreakLimitMinutes = 30,
  }) {
    const isEnabled = Boolean(enabled);
    const lat = Number(latitude) || 0;
    const lon = Number(longitude) || 0;
    const radius = Number(radiusMeters) || 100;
    const lunchLimit = Number(lunchBreakLimitMinutes);

    if (isEnabled) {
      if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
        throw new AppError('Valid latitude (-90 to 90) is required', 400);
      }
      if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
        throw new AppError('Valid longitude (-180 to 180) is required', 400);
      }
    }
    if (radius < 10 || radius > 10000) {
      throw new AppError('Radius must be between 10 and 10000 meters', 400);
    }
    if (!Number.isFinite(lunchLimit) || lunchLimit < 0 || lunchLimit > 240) {
      throw new AppError('Lunch break limit must be between 0 and 240 minutes', 400);
    }

    return this.officeSettingsRepository.saveSettings({
      enabled: isEnabled,
      officeName: officeName.trim() || 'Main Office',
      latitude: lat,
      longitude: lon,
      radiusMeters: radius,
      lunchBreakLimitMinutes: lunchLimit,
    });
  }
}
