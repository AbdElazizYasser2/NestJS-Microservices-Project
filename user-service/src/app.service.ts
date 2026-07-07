import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class AppService {
  private users: User[] = [];
  private nextId = 1;

  getAllUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new RpcException(`User with id ${id} not found`);
    }
    return user;
  }

  createUser(dto: CreateUserDto): User {
    const user: User = {
      ...dto,
      id: this.nextId++,
    };
    this.users.push(user);
    return user;
  }

  updateUser(id: number, dto: UpdateUserDto): User {
    const user = this.getUserById(id);
    Object.assign(user, dto);
    return user;
  }

  deleteUser(id: number): { message: string } {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new RpcException(`User with id ${id} not found`);
    }
    this.users.splice(index, 1);
    return { message: `User with id ${id} deleted successfully` };
  }
}
