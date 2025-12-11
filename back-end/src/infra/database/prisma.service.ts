import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private prisma: PrismaClient;

  constructor() {
    // Setup PostgreSQL connection pool untuk Prisma v7
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    const adapter = new PrismaPg(pool);

    this.prisma = new PrismaClient({
      adapter,
      log: ['query', 'error', 'warn'],
    });
  }

  async onModuleInit() {
    await this.prisma.$connect();
  }

  async onModuleDestroy() {
    await this.prisma.$disconnect();
  }

  // Expose client untuk digunakan di controller/service
  get client() {
    return this.prisma;
  }

  // Proxy untuk akses langsung ke model
  get user() {
    return this.prisma.user;
  }

  // Untuk transaction
  get $transaction() {
    return this.prisma.$transaction.bind(this.prisma);
  }
}
