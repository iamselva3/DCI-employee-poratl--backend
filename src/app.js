import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { MongoUserRepository } from './infrastructure/repositories/MongoUserRepository.js';
import { MongoAttendanceRepository } from './infrastructure/repositories/MongoAttendanceRepository.js';
import { MongoPermissionRepository } from './infrastructure/repositories/MongoPermissionRepository.js';
import { MongoOfficeSettingsRepository } from './infrastructure/repositories/MongoOfficeSettingsRepository.js';
import { MongoPayrollRepository } from './infrastructure/repositories/MongoPayrollRepository.js';
import { BcryptPasswordHasher } from './infrastructure/security/BcryptPasswordHasher.js';
import { JwtTokenService } from './infrastructure/security/JwtTokenService.js';

import { LoginUser } from './application/use-cases/auth/LoginUser.js';
import { ClockIn } from './application/use-cases/attendance/ClockIn.js';
import { ClockOut } from './application/use-cases/attendance/ClockOut.js';
import { StartLunch } from './application/use-cases/attendance/StartLunch.js';
import { EndLunch } from './application/use-cases/attendance/EndLunch.js';
import { GetAttendanceHistory } from './application/use-cases/attendance/GetAttendanceHistory.js';
import { ApplyPermission } from './application/use-cases/permissions/ApplyPermission.js';
import { GetPermissions } from './application/use-cases/permissions/GetPermissions.js';
import { ReviewPermission } from './application/use-cases/permissions/ReviewPermission.js';
import { AssignPermission } from './application/use-cases/permissions/AssignPermission.js';
import { AddEmployee } from './application/use-cases/admin/AddEmployee.js';
import { UpdateEmployee } from './application/use-cases/admin/UpdateEmployee.js';
import { DeleteEmployee } from './application/use-cases/admin/DeleteEmployee.js';
import { ListEmployees } from './application/use-cases/admin/ListEmployees.js';
import { GetOfficeLocation } from './application/use-cases/admin/GetOfficeLocation.js';
import { UpdateOfficeLocation } from './application/use-cases/admin/UpdateOfficeLocation.js';

import { AuthController } from './interfaces/http/controllers/AuthController.js';
import { AttendanceController } from './interfaces/http/controllers/AttendanceController.js';
import { PermissionController } from './interfaces/http/controllers/PermissionController.js';
import { AdminController } from './interfaces/http/controllers/AdminController.js';

import { createAuthMiddleware } from './interfaces/http/middlewares/authMiddleware.js';
import { errorMiddleware } from './interfaces/http/middlewares/errorMiddleware.js';
import { createAuthRoutes } from './interfaces/http/routes/authRoutes.js';
import { createAttendanceRoutes } from './interfaces/http/routes/attendanceRoutes.js';
import { createPermissionRoutes } from './interfaces/http/routes/permissionRoutes.js';
import { createAdminRoutes } from './interfaces/http/routes/adminRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp(env) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Infrastructure dependencies
  const userRepository = new MongoUserRepository();
  const attendanceRepository = new MongoAttendanceRepository();
  const permissionRepository = new MongoPermissionRepository();
  const officeSettingsRepository = new MongoOfficeSettingsRepository();
  const payrollRepository = new MongoPayrollRepository();
  const passwordHasher = new BcryptPasswordHasher();
  const tokenService = new JwtTokenService(env.jwtSecret, env.jwtExpiresIn);

  // Use cases
  const loginUser = new LoginUser(userRepository, passwordHasher, tokenService, officeSettingsRepository);
  const clockIn = new ClockIn(attendanceRepository);
  const clockOut = new ClockOut(attendanceRepository, officeSettingsRepository);
  const startLunch = new StartLunch(attendanceRepository);
  const endLunch = new EndLunch(attendanceRepository);
  const getAttendanceHistory = new GetAttendanceHistory(attendanceRepository);
  const applyPermission = new ApplyPermission(permissionRepository);
  const getPermissions = new GetPermissions(permissionRepository);
  const reviewPermission = new ReviewPermission(permissionRepository);
  const assignPermission = new AssignPermission(permissionRepository, userRepository);
  const addEmployee = new AddEmployee(userRepository, passwordHasher);
  const updateEmployee = new UpdateEmployee(userRepository, passwordHasher);
  const deleteEmployee = new DeleteEmployee(userRepository);
  const listEmployees = new ListEmployees(userRepository);
  const getOfficeLocation = new GetOfficeLocation(officeSettingsRepository);
  const updateOfficeLocation = new UpdateOfficeLocation(officeSettingsRepository);

  // Controllers
  const authController = new AuthController(loginUser, userRepository, officeSettingsRepository);
  const attendanceController = new AttendanceController(
    clockIn,
    clockOut,
    startLunch,
    endLunch,
    getAttendanceHistory
  );
  const permissionController = new PermissionController(
    applyPermission,
    getPermissions,
    reviewPermission,
    assignPermission
  );
  const adminController = new AdminController(
    addEmployee,
    updateEmployee,
    deleteEmployee,
    listEmployees,
    getOfficeLocation,
    updateOfficeLocation,
    payrollRepository
  );

  // Middlewares & routes
  const authMiddleware = createAuthMiddleware(tokenService, userRepository);

  const healthHandler = (_req, res) => {
    const dbConnected = mongoose.connection.readyState === 1;
    res.status(dbConnected ? 200 : 503).json({
      status: dbConnected ? 'ok' : 'degraded',
      db: dbConnected ? 'connected' : 'disconnected',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    });
  };

  app.get('/health', healthHandler);
  app.head('/health', (_req, res) => res.sendStatus(mongoose.connection.readyState === 1 ? 200 : 503));
  app.get('/api/health', healthHandler);
  app.head('/api/health', (_req, res) => res.sendStatus(mongoose.connection.readyState === 1 ? 200 : 503));

  app.use('/api/auth', createAuthRoutes(authController, authMiddleware));
  app.use('/api/attendance', createAttendanceRoutes(attendanceController, authMiddleware));
  app.use('/api/permissions', createPermissionRoutes(permissionController, authMiddleware));
  app.use('/api/admin', createAdminRoutes(adminController, authMiddleware));

  // Serve built React frontend in production (or whenever dist exists)
  const frontendDistPath = path.resolve(__dirname, '../../frontend/dist');
  if (fs.existsSync(frontendDistPath)) {
    app.use(express.static(frontendDistPath));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) return next();
      return res.sendFile(path.join(frontendDistPath, 'index.html'));
    });
  }

  app.use(errorMiddleware);

  return { app, userRepository, passwordHasher };
}
