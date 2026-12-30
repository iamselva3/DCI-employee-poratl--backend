import { AppError } from '../../../domain/errors/AppError.js';

export class UpdateEmployee {
  constructor(userRepository, passwordHasher) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
  }

  async execute({ employeeId, name, email, password, role, department }) {
    const existing = await this.userRepository.findById(employeeId);
    if (!existing) {
      throw new AppError('Employee not found', 404);
    }

    const updates = {};

    if (name !== undefined) {
      if (!name.trim()) throw new AppError('Name cannot be empty', 400);
      updates.name = name.trim();
    }

    if (email !== undefined) {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail) throw new AppError('Email cannot be empty', 400);
      if (normalizedEmail !== existing.email) {
        const duplicate = await this.userRepository.findByEmail(normalizedEmail);
        if (duplicate) {
          throw new AppError('An employee with this email already exists', 409);
        }
      }
      updates.email = normalizedEmail;
    }

    if (department !== undefined) {
      updates.department = department.trim() || 'General';
    }

    if (role !== undefined) {
      updates.role = role === 'admin' ? 'admin' : 'employee';
    }

    if (password && password.length > 0) {
      updates.passwordHash = await this.passwordHasher.hash(password);
    }

    const updated = await this.userRepository.updateById(employeeId, updates);
    return updated.toPublicJSON();
  }
}
