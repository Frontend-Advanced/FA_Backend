import { Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('me')
  //   @UseGuards(JwtAuthGuard)
  me(@Req() req) {
    return this.userService.findById(req.user.userId);
  }

  @Get(':id')
  //   @UseGuards(JwtAuthGuard)
  getById(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Put('change-role')
  //   @UseGuards(JwtAuthGuard, AdminGuard)
  changeRole(@Req() req) {
    return this.userService.changeRole({
      userId: req.body.userId,
      role: req.body.role,
    });
  }

  @Get('')
  //   @UseGuards()
  users() {
    return this.userService.findAllUsers();
  }

  @Post('')
  createUser(@Req() req) {
    return this.userService.create(req.body);
  }

  @Delete(':id')
  //   @UseGuards(JwtAuthGuard, AdminGuard)
  deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(id);
  }
}
