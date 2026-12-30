import mongoose from 'mongoose';

const permissionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    type: {
      type: String,
      enum: ['Leave', 'Late Arrival', 'Early Exit', 'Half Day', 'Personal'],
      required: true,
    },
    date: { type: String, required: true },
    hours: { type: String, default: '', trim: true },
    reason: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    adminNote: { type: String, default: '' },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  },
  { timestamps: true }
);

export const PermissionModel = mongoose.model('Permission', permissionSchema);
