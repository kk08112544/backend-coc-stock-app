import { Module } from '@nestjs/common';
import { EquipService } from './equip.service';
import { EquipController } from './equip.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [EquipController],
  providers: [EquipService,PrismaService],
})
export class EquipModule {}
