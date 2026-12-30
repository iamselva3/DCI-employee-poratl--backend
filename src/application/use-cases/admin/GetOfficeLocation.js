export class GetOfficeLocation {
  constructor(officeSettingsRepository) {
    this.officeSettingsRepository = officeSettingsRepository;
  }

  async execute() {
    return this.officeSettingsRepository.getSettings();
  }
}
