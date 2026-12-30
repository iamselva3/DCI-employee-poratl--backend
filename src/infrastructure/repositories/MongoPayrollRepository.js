import { PayrollModel } from '../database/mongoose/models/PayrollModel.js';

export class MongoPayrollRepository {
  async findByMonth(month) {
    return PayrollModel.find({ month }).sort({ name: 1 }).lean();
  }

  async bulkUpsert(month, rows) {
    if (!rows.length) return [];
    const ops = rows.map((r) => ({
      updateOne: {
        filter: { month, employeeId: String(r.employeeId) },
        update: {
          $set: {
            month,
            employeeId: String(r.employeeId),
            name: r.name,
            email: r.email || '',
            department: r.department || 'General',
            basicSalary: Number(r.basicSalary) || 0,
            allowances: Number(r.allowances) || 0,
            bonus: Number(r.bonus) || 0,
            deductions: Number(r.deductions) || 0,
            netPay: Number(r.netPay) || 0,
            notes: r.notes || '',
          },
        },
        upsert: true,
      },
    }));
    await PayrollModel.bulkWrite(ops);
    return this.findByMonth(month);
  }
}
