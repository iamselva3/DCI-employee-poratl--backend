import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    clockIn: { type: Date, required: true },
    clockOut: { type: Date, default: null },
    lunchStart: { type: Date, default: null },
    lunchEnd: { type: Date, default: null },
    lunchMinutes: { type: Number, default: 0 },
    excessLunchMinutes: { type: Number, default: 0 },
    totalMinutes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

attendanceSchema.index({ userId: 1, date: 1 }, { unique: true });

export const AttendanceModel = mongoose.model('Attendance', attendanceSchema);
