export class Attendance {
  constructor({ id, userId, userName, date, clockIn, clockOut = null, totalMinutes = 0 }) {
    this.id = id;
    this.userId = userId;
    this.userName = userName;
    this.date = date; // YYYY-MM-DD
    this.clockIn = clockIn;
    this.clockOut = clockOut;
    this.totalMinutes = totalMinutes;
  }

  isClockedOut() {
    return Boolean(this.clockOut);
  }
}
