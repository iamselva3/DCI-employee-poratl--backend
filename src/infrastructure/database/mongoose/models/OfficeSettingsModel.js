import mongoose from 'mongoose';

const officeSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    officeName: { type: String, default: 'Main Office', trim: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    radiusMeters: { type: Number, default: 100 },
  },
  { timestamps: true }
);

export const OfficeSettingsModel = mongoose.model('OfficeSettings', officeSettingsSchema);
