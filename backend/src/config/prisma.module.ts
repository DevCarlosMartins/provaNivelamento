import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.serve';


@Global()
@Module({
    providers: [PrismaService], 
    exports: [PrismaService] 
})

export class PrismaModule {}
