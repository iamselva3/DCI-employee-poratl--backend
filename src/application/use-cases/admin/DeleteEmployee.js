import { AppError } from '../../../domain/errors/AppError.js';

export class DeleteEmployee {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute({ employeeId, requesterId }) {
    if (employeeId === requesterId) {
      throw new AppError('You cannot delete your own admin account', 400);
    }

    const existing = await this.userRepository.findById(employeeId);
    if (!existing) {
      throw new AppError('Employee not found', 404);
    }

    await this.userRepository.deleteById(employeeId);
    return { deletedId: employeeId };
  }
}
