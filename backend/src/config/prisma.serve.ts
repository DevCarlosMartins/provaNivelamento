import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { defineConfig, env } from "prisma/config";
import { PrismaClient } from '../../../src/generated';


export default defineConfig({
  datasource: {
    url: env("DATABASE_URL"),
  },
});

@Injectable()
export class PrismaService extends PrismaClient
 implements OnModuleInit, OnModuleDestroy {
 async onModuleInit() { await this.$connect(); }
 async onModuleDestroy() { await this.$disconnect(); }
}
