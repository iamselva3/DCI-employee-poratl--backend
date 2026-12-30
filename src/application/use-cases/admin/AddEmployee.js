import { AppError } from '../../../domain/errors/AppError.js';

export class AddEmployee {
  constructor(userRepository, passwordHasher) {
    this.userRepository = userRepository;
    this.passwordHasher = passwordHasher;
  }

  async execute({ name, email, password, role = 'employee', department = 'General' }) {
    if (!name?.trim() || !email?.trim() || !password) {
      throw new AppError('Name, email, and password are required', 400);
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await this.userRepository.findByEmail(normalizedEmail);
    if (existing) {
      throw new AppError('An employee with this email already exists', 409);
    }

    const safeRole = role === 'admin' ? 'admin' : 'employee';
    const passwordHash = await this.passwordHasher.hash(password);

    const created = await this.userRepository.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: safeRole,
      department: department?.trim() || 'General',
    });

    return created.toPublicJSON();
  }
}
