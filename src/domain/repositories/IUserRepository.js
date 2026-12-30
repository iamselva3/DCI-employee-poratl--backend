export class IUserRepository {
  async findByEmail(_email) { throw new Error('Not implemented'); }
  async findById(_id) { throw new Error('Not implemented'); }
  async findAll() { throw new Error('Not implemented'); }
  async create(_userData) { throw new Error('Not implemented'); }
  async updateById(_id, _updates) { throw new Error('Not implemented'); }
  async deleteById(_id) { throw new Error('Not implemented'); }
}
