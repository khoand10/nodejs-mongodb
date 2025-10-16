import { Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  age?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDto {
  name: string;
  email: string;
  age?: number;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  age?: number;
  isActive?: boolean;
}
