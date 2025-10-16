import { UserModel } from './user.model';
import { IUser, CreateUserDto, UpdateUserDto } from './user.interface';

export class UserRepository {
  async create(userData: CreateUserDto): Promise<IUser> {
    const user = new UserModel(userData);
    return await user.save();
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    filter: any = {}
  ): Promise<{ users: IUser[]; total: number }> {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      UserModel.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      UserModel.countDocuments(filter),
    ]);

    return { users, total };
  }

  async findById(id: string): Promise<IUser | null> {
    return await UserModel.findById(id);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return await UserModel.findOne({ email });
  }

  async update(id: string, userData: UpdateUserDto): Promise<IUser | null> {
    return await UserModel.findByIdAndUpdate(id, userData, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id: string): Promise<IUser | null> {
    return await UserModel.findByIdAndDelete(id);
  }

  async exists(id: string): Promise<boolean> {
    const count = await UserModel.countDocuments({ _id: id });
    return count > 0;
  }
}
