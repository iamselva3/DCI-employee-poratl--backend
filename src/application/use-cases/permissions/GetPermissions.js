export class GetPermissions {
  constructor(permissionRepository) {
    this.permissionRepository = permissionRepository;
  }

  async execute({ userId, isAdmin = false }) {
    if (isAdmin) {
      return this.permissionRepository.findAll();
    }
    return this.permissionRepository.findByUser(userId);
  }
}
