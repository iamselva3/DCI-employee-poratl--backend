export class GetAttendanceHistory {
  constructor(attendanceRepository) {
    this.attendanceRepository = attendanceRepository;
  }

  async execute({ userId, isAdmin = false }) {
    if (isAdmin) {
      return this.attendanceRepository.findAll();
    }
    return this.attendanceRepository.findByUser(userId);
  }
}
