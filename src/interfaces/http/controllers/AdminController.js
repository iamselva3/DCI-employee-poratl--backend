export class AdminController {
  constructor(addEmployeeUseCase, deleteEmployeeUseCase, listEmployeesUseCase) {
    this.addEmployeeUseCase = addEmployeeUseCase;
    this.deleteEmployeeUseCase = deleteEmployeeUseCase;
    this.listEmployeesUseCase = listEmployeesUseCase;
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
}
