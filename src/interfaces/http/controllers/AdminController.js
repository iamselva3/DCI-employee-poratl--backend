export class AdminController {
  constructor(
    addEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    listEmployeesUseCase,
    getOfficeLocationUseCase,
    updateOfficeLocationUseCase
  ) {
    this.addEmployeeUseCase = addEmployeeUseCase;
    this.updateEmployeeUseCase = updateEmployeeUseCase;
    this.deleteEmployeeUseCase = deleteEmployeeUseCase;
    this.listEmployeesUseCase = listEmployeesUseCase;
    this.getOfficeLocationUseCase = getOfficeLocationUseCase;
    this.updateOfficeLocationUseCase = updateOfficeLocationUseCase;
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
}
