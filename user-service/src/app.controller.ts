import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { AppService } from './app.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserIdDto } from './dto/user-id.dto';
import { UpdateUserPayloadDto } from './dto/update-user-payload.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern({ cmd: 'GET_ALL_USERS' })
  getAllUsers() {
    return this.appService.getAllUsers();
  }

  @MessagePattern({ cmd: 'GET_USER_BY_ID' })
  getUserById(@Payload() payload: UserIdDto) {
    return this.appService.getUserById(payload.id);
  }

  @MessagePattern({ cmd: 'CREATE_USER' })
  createUser(@Payload() user: CreateUserDto) {
    return this.appService.createUser(user);
  }

  @MessagePattern({ cmd: 'UPDATE_USER' })
  updateUser(@Payload() payload: UpdateUserPayloadDto) {
    return this.appService.updateUser(payload.id, payload.data);
  }

  @MessagePattern({ cmd: 'DELETE_USER' })
  deleteUser(@Payload() payload: UserIdDto) {
    return this.appService.deleteUser(payload.id);
  }
}
