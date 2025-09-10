import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AwsModule } from './aws/aws.module';
import { AuthModule } from './auth/auth.module';
import { EquipModule } from './equip/equip.module';
import { CartModule } from './cart/cart.module';
import { DisbursementModule } from './disbursement/disbursement.module';


@Module({
  imports: [AwsModule, AuthModule, EquipModule, CartModule, DisbursementModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
