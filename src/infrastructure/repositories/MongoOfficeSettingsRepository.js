import { IOfficeSettingsRepository } from '../../domain/repositories/IOfficeSettingsRepository.js';
import { OfficeSettings } from '../../domain/entities/OfficeSettings.js';
import { OfficeSettingsModel } from '../database/mongoose/models/OfficeSettingsModel.js';

function toDomain(doc) {
  if (!doc) return null;
  return new OfficeSettings({
    id: doc._id.toString(),
    enabled: Boolean(doc.enabled),
    officeName: doc.officeName,
    latitude: doc.latitude,
    longitude: doc.longitude,
    radiusMeters: doc.radiusMeters,
    lunchBreakLimitMinutes: doc.lunchBreakLimitMinutes ?? 30,
    updatedAt: doc.updatedAt,
  });
}

export class MongoOfficeSettingsRepository extends IOfficeSettingsRepository {
  async getSettings() {
    const doc = await OfficeSettingsModel.findOne({ key: 'default' });
    return toDomain(doc);
  }

  async saveSettings({ enabled, officeName, latitude, longitude, radiusMeters, lunchBreakLimitMinutes }) {
    const doc = await OfficeSettingsModel.findOneAndUpdate(
      { key: 'default' },
      {
        key: 'default',
        enabled: Boolean(enabled),
        officeName,
        latitude,
        longitude,
        radiusMeters,
        lunchBreakLimitMinutes,
      },
      { upsert: true, new: true }
    );
    return toDomain(doc);
  }
}
