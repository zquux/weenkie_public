import { Module } from '@nestjs/common';
import { StripeService } from 'src/stripe.service';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';
import { UserService } from 'src/user/user.service';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [BillingController],
  providers: [BillingService, StripeService, UserService, PrismaService],
  exports: [BillingService]
})
export class BillingModule {}
