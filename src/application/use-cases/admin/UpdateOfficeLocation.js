import { AppError } from '../../../domain/errors/AppError.js';

export class UpdateOfficeLocation {
  constructor(officeSettingsRepository) {
    this.officeSettingsRepository = officeSettingsRepository;
  }

  async execute({ officeName = 'Main Office', latitude, longitude, radiusMeters = 100 }) {
    const lat = Number(latitude);
    const lon = Number(longitude);
    const radius = Number(radiusMeters) || 100;

    if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
      throw new AppError('Valid latitude (-90 to 90) is required', 400);
    }
    if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
      throw new AppError('Valid longitude (-180 to 180) is required', 400);
    }
    if (radius < 10 || radius > 10000) {
      throw new AppError('Radius must be between 10 and 10000 meters', 400);
    }

    return this.officeSettingsRepository.saveSettings({
      officeName: officeName.trim() || 'Main Office',
      latitude: lat,
      longitude: lon,
      radiusMeters: radius,
    });
  }
}
