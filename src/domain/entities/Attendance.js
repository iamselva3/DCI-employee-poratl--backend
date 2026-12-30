export class Attendance {
  constructor({
    id,
    userId,
    userName,
    date,
    clockIn,
    clockOut = null,
    lunchStart = null,
    lunchEnd = null,
    lunchMinutes = 0,
    excessLunchMinutes = 0,
    totalMinutes = 0,
  }) {
    this.id = id;
    this.userId = userId;
    this.userName = userName;
    this.date = date; // YYYY-MM-DD
    this.clockIn = clockIn;
    this.clockOut = clockOut;
    this.lunchStart = lunchStart;
    this.lunchEnd = lunchEnd;
    this.lunchMinutes = lunchMinutes;
    this.excessLunchMinutes = excessLunchMinutes;
    this.totalMinutes = totalMinutes;
  }

  isClockedOut() {
    return Boolean(this.clockOut);
  }

  isOnLunch() {
    return Boolean(this.lunchStart && !this.lunchEnd);
  }
}
