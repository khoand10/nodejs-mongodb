import { UserRepository } from './user.repository';
import { IUser, CreateUserDto, UpdateUserDto } from './user.interface';
import { AppError } from '../../shared/middleware/error.middleware';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(userData: CreateUserDto): Promise<IUser> {
    // Check if email already exists
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new AppError(409, 'Email already exists');
    }

    return await this.userRepository.create(userData);
  }

  async getAllUsers(
    page: number = 1,
    limit: number = 10,
    isActive?: boolean
  ): Promise<{ users: IUser[]; total: number }> {
    const filter: any = {};
    if (isActive !== undefined) {
      filter.isActive = isActive;
    }

    return await this.userRepository.findAll(page, limit, filter);
  }

  async getUserById(id: string): Promise<IUser> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new AppError(404, 'User not found');
    }
    return user;
  }

  async updateUser(id: string, userData: UpdateUserDto): Promise<IUser> {
    // Check if user exists
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new AppError(404, 'User not found');
    }

    // Check if email is being updated and if it already exists
    if (userData.email && userData.email !== existingUser.email) {
      const emailExists = await this.userRepository.findByEmail(userData.email);
      if (emailExists) {
        throw new AppError(409, 'Email already exists');
      }
    }

    const updatedUser = await this.userRepository.update(id, userData);
    if (!updatedUser) {
      throw new AppError(500, 'Failed to update user');
    }

    return updatedUser;
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.userRepository.delete(id);
    if (!user) {
      throw new AppError(404, 'User not found');
    }
  }
}
