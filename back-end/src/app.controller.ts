import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './infra/database/prisma.service';

// @Controller()
// export class AppController {
//   constructor(private readonly appService: AppService) {}

//   @Get()
//   getHello(): string {
//     return this.appService.getHello();
//   }
// }

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @Get()
  getHello(): string {
    return 'API is running!';
  }

  // Get all users
  @Get('users')
  async getAllUsers() {
    return this.prisma.user.findMany();
  }

  // Get user by id
  @Get('users/:id')
  async getUserById(@Param('id') id: string) {
    return this.prisma.user.findUnique({
      where: { id: Number(id) },
    });
  }

  // Create user
  @Post('users')
  async createUser(@Body() data: { email: string; name?: string }) {
    return this.prisma.user.create({
      data,
    });
  }

  // Delete user
  @Delete('users/:id')
  async deleteUser(@Param('id') id: string) {
    return this.prisma.user.delete({
      where: { id: Number(id) },
    });
  }
}
