import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Agar bisa dipakai di semua module tanpa perlu impor lagi
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
