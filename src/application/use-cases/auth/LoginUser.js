import { AppError } from '../../../domain/errors/AppError.js';
import { calculateDistanceMeters } from '../../../domain/entities/OfficeSettings.js';

export class LoginUser {
  constructor(userRepository, passwordHasher, tokenService, officeSettingsRepository = null) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
    this.tokenService = tokenService;
    this.officeSettingsRepository = officeSettingsRepository;
  }

  async execute({ email, password, latitude, longitude, accuracy }) {
    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.userRepository.findByEmail(normalizedEmail);
    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const isMatch = await this.passwordHasher.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new AppError('Invalid email or password', 401);
    }

    // Enforce office geofence for employees only when enabled by admin
    if (!user.isAdmin() && this.officeSettingsRepository) {
      const office = await this.officeSettingsRepository.getSettings();
      if (office && office.enabled) {
        const lat = Number(latitude);
        const lon = Number(longitude);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
          throw new AppError('Location access is required to verify you are in the office', 400);
        }

        const distance = calculateDistanceMeters(lat, lon, office.latitude, office.longitude);
        const accuracyBuffer = Number.isFinite(Number(accuracy)) ? Math.min(Math.max(Number(accuracy), 0), 100) : 0;
        if (distance > office.radiusMeters + accuracyBuffer) {
          throw new AppError('Office away', 403);
        }
      }
    }

    const token = this.tokenService.sign({
      id: user.id,
      role: user.role,
      email: user.email,
      name: user.name,
    });

    return {
      token,
      user: user.toPublicJSON(),
    };
  }
}
