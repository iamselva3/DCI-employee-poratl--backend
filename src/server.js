import { env } from './infrastructure/config/env.js';
import { connectDatabase } from './infrastructure/config/db.js';
import { seedDefaultAdmin } from './infrastructure/seed/seedAdmin.js';
import { createApp } from './app.js';

async function startServer() {
  await connectDatabase(env.mongodbUri);

  const { app, userRepository, passwordHasher } = createApp(env);

  await seedDefaultAdmin({
    userRepository,
    passwordHasher,
    adminEmail: env.adminEmail,
    adminPassword: env.adminPassword,
    adminName: env.adminName,
  });

  app.listen(env.port, () => {
    console.log(`Server listening on port ${env.port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
