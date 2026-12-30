export async function seedDefaultAdmin({ userRepository, passwordHasher, adminEmail, adminPassword, adminName }) {
  const existing = await userRepository.findByEmail(adminEmail.toLowerCase());
  if (existing) {
    return;
  }

  const passwordHash = await passwordHasher.hash(adminPassword);
  await userRepository.create({
    name: adminName,
    email: adminEmail.toLowerCase(),
    passwordHash,
    role: 'admin',
    department: 'Administration',
  });
  console.log(`Seeded default admin account: ${adminEmail}`);
}
