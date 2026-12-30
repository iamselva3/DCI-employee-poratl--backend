export class AdminController {
  constructor(
    addEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    listEmployeesUseCase,
    getOfficeLocationUseCase,
    updateOfficeLocationUseCase,
    payrollRepository = null
  ) {
    this.addEmployeeUseCase = addEmployeeUseCase;
    this.updateEmployeeUseCase = updateEmployeeUseCase;
    this.deleteEmployeeUseCase = deleteEmployeeUseCase;
    this.listEmployeesUseCase = listEmployeesUseCase;
    this.getOfficeLocationUseCase = getOfficeLocationUseCase;
    this.updateOfficeLocationUseCase = updateOfficeLocationUseCase;
    this.payrollRepository = payrollRepository;
  }

  listEmployees = async (_req, res, next) => {
    try {
      const employees = await this.listEmployeesUseCase.execute();
      res.json({ employees });
    } catch (error) {
      next(error);
    }
  };

  addEmployee = async (req, res, next) => {
    try {
      const employee = await this.addEmployeeUseCase.execute(req.body);
      res.status(201).json({ employee });
    } catch (error) {
      next(error);
    }
  };

  updateEmployee = async (req, res, next) => {
    try {
      const employee = await this.updateEmployeeUseCase.execute({
        employeeId: req.params.id,
        ...req.body,
      });
      res.json({ employee });
    } catch (error) {
      next(error);
    }
  };

  deleteEmployee = async (req, res, next) => {
    try {
      const result = await this.deleteEmployeeUseCase.execute({
        employeeId: req.params.id,
        requesterId: req.user.id,
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  };

  getOfficeLocation = async (_req, res, next) => {
    try {
      const office = await this.getOfficeLocationUseCase.execute();
      res.json({ office });
    } catch (error) {
      next(error);
    }
  };

  updateOfficeLocation = async (req, res, next) => {
    try {
      const office = await this.updateOfficeLocationUseCase.execute(req.body);
      res.json({ office });
    } catch (error) {
      next(error);
    }
  };

  getPayroll = async (req, res, next) => {
    try {
      const month = req.query.month || new Date().toISOString().slice(0, 7);
      const records = this.payrollRepository ? await this.payrollRepository.findByMonth(month) : [];
      res.json({ month, records });
    } catch (error) {
      next(error);
    }
  };

  importPayroll = async (req, res, next) => {
    try {
      const { month, rows } = req.body;
      if (!month || !Array.isArray(rows)) {
        return res.status(400).json({ error: 'Month and rows array are required' });
      }
      const records = this.payrollRepository ? await this.payrollRepository.bulkUpsert(month, rows) : [];
      return res.json({ month, records });
    } catch (error) {
      return next(error);
    }
  };
}
