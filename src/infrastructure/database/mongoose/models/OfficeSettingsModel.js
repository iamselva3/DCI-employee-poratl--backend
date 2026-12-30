import mongoose from 'mongoose';

const officeSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    enabled: { type: Boolean, default: false },
    officeName: { type: String, default: 'Main Office', trim: true },
    latitude: { type: Number, default: 0 },
    longitude: { type: Number, default: 0 },
    radiusMeters: { type: Number, default: 100 },
    lunchBreakLimitMinutes: { type: Number, default: 30 },
  },
  { timestamps: true }
);

export const OfficeSettingsModel = mongoose.model('OfficeSettings', officeSettingsSchema);
