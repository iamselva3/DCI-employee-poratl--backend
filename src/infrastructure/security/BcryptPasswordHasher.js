import bcrypt from 'bcryptjs';

export class BcryptPasswordHasher {
  async hash(plainText) {
    return bcrypt.hash(plainText, 10);
  }

  async compare(plainText, hash) {
    return bcrypt.compare(plainText, hash);
  }
}
