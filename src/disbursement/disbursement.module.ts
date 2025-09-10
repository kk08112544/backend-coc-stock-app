import { Module } from '@nestjs/common';
import { DisbursementService } from './disbursement.service';
import { DisbursementController } from './disbursement.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [DisbursementController],
  providers: [DisbursementService,PrismaService],
})
export class DisbursementModule {}
