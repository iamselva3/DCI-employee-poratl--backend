import { IOfficeSettingsRepository } from '../../domain/repositories/IOfficeSettingsRepository.js';
import { OfficeSettings } from '../../domain/entities/OfficeSettings.js';
import { OfficeSettingsModel } from '../database/mongoose/models/OfficeSettingsModel.js';

function toDomain(doc) {
  if (!doc) return null;
  return new OfficeSettings({
    id: doc._id.toString(),
    officeName: doc.officeName,
    latitude: doc.latitude,
    longitude: doc.longitude,
    radiusMeters: doc.radiusMeters,
    updatedAt: doc.updatedAt,
  });
}

export class MongoOfficeSettingsRepository extends IOfficeSettingsRepository {
  async getSettings() {
    const doc = await OfficeSettingsModel.findOne({ key: 'default' });
    return toDomain(doc);
  }

  async saveSettings({ officeName, latitude, longitude, radiusMeters }) {
    const doc = await OfficeSettingsModel.findOneAndUpdate(
      { key: 'default' },
      { key: 'default', officeName, latitude, longitude, radiusMeters },
      { upsert: true, new: true }
    );
    return toDomain(doc);
  }
}
