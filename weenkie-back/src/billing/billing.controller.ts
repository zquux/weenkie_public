// src/stripe/stripe.controller.ts
import {
  Body,
  Controller,
  HttpCode,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { BillingService } from './billing.service';

import { Auth } from 'src/auth/decorators/auth.decorator';
import { currentUser } from 'src/auth/decorators/user.decorator';
import type Stripe from 'stripe';
import { StripeService } from 'src/stripe.service';

@Controller('pricing')
export class BillingController {
  constructor(private readonly billingService: BillingService, private readonly stripeService: StripeService) {}
  
  @Post('/checkout')
  @HttpCode(200)
  @Auth()
  async checkout(@currentUser('id') userId: string) {
    return this.billingService.createCheckoutSession(userId);
  }

  @Post('/stripe/webhooks')
  @HttpCode(200)
  async handleWebhook(@Req() req: Request, @Res() res: Response) {

    const sig = req.headers['stripe-signature'] as string;

    // @ts-ignore: req.body is Buffer from raw() middleware
    const event = this.stripeService.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );

    await this.billingService.handleEvent(event);
    return res.json({ received: true });
  }
    
}
