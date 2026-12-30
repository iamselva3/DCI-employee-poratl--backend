export class User {
  constructor({ id, name, email, passwordHash, role = 'employee', department = 'General', createdAt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.role = role;
    this.department = department;
    this.createdAt = createdAt;
  }

  isAdmin() {
    return this.role === 'admin';
  }

  toPublicJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
      department: this.department,
      createdAt: this.createdAt,
    };
  }
}
