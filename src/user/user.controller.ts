import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userServices: UserService) {}

  @Get()
  findAll() {
    return this.userServices.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userServices.findOne(+id);
  }

  @Post()
  create(
    @Body() user: { name: string; email: string; role: 'CLIENT' | 'ADMIN' },
  ) {
    return this.userServices.create(user);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    userUpdate: { name?: string; email?: string; role?: 'CLIENT' | 'ADMIN' },
  ) {
    return this.userServices.update(+id, userUpdate);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userServices.delete(+id);
  }
}
