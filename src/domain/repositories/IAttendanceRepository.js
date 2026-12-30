export class IAttendanceRepository {
  async findByUserAndDate(_userId, _date) { throw new Error('Not implemented'); }
  async findByUser(_userId) { throw new Error('Not implemented'); }
  async findAll() { throw new Error('Not implemented'); }
  async create(_data) { throw new Error('Not implemented'); }
  async updateById(_id, _updates) { throw new Error('Not implemented'); }
  async updateClockOut(_id, _clockOut, _totalMinutes) { throw new Error('Not implemented'); }
}
