import { Request, Response } from 'express';
import { UserService } from './user.service';
import { ResponseUtil } from '../../shared/utils/response.util';
import { asyncHandler } from '../../shared/utils/async-handler.util';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  createUser = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.userService.createUser(req.body);
    return ResponseUtil.created(res, user, 'User created successfully');
  });

  getAllUsers = asyncHandler(async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const isActive = req.query.isActive
      ? req.query.isActive === 'true'
      : undefined;

    const { users, total } = await this.userService.getAllUsers(page, limit, isActive);

    return ResponseUtil.paginated(res, users, page, limit, total, 'Users retrieved successfully');
  });

  getUserById = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.userService.getUserById(req.params.id);
    return ResponseUtil.success(res, user, 'User retrieved successfully');
  });

  updateUser = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.userService.updateUser(req.params.id, req.body);
    return ResponseUtil.success(res, user, 'User updated successfully');
  });

  deleteUser = asyncHandler(async (req: Request, res: Response) => {
    await this.userService.deleteUser(req.params.id);
    return ResponseUtil.success(res, null, 'User deleted successfully');
  });
}
