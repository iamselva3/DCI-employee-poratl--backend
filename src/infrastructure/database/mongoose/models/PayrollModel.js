import mongoose from 'mongoose';

const payrollSchema = new mongoose.Schema(
  {
    month: { type: String, required: true }, // YYYY-MM
    employeeId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, default: '' },
    department: { type: String, default: 'General' },
    basicSalary: { type: Number, default: 0 },
    allowances: { type: Number, default: 0 },
    bonus: { type: Number, default: 0 },
    deductions: { type: Number, default: 0 },
    netPay: { type: Number, default: 0 },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

payrollSchema.index({ month: 1, employeeId: 1 }, { unique: true });

export const PayrollModel = mongoose.model('Payroll', payrollSchema);
