import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { StripeService } from '../stripe.service';
import { UserService } from 'src/user/user.service';
import Stripe from 'stripe';
import { UserDto } from 'src/user/user.dto';
import { Role } from 'prisma/generated/client';



@Injectable()
export class BillingService {
  constructor(private readonly stripeService: StripeService, private readonly userService: UserService) {}

  async createCheckoutSession (userId: string) {
    const user = await this.userService.getById(userId);
    if (!user) return
  
    const session = await this.stripeService.checkout.sessions.create({
      mode: 'subscription',
      customer_email: user.email,
      line_items: [{ price: process.env.STRIPE_PRICE_SUBS!, quantity: 1 }],
      success_url: process.env.APP_URL + '/pricing/success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: process.env.APP_URL + '/pricing/cancel',
      metadata: { userId },

    })

    return session.url
  }
 async handleEvent(event: Stripe.Event) {
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId as string | undefined;
        if (!userId) {
          throw new InternalServerErrorException('userId missing in metadata');
        }

        return this.onCheckoutSessionCompleted(userId, session);

      default:
        return null;
    }
  }

  private async onCheckoutSessionCompleted(userId: string, session: Stripe.Checkout.Session) {
    await this.userService.update(userId, {
    role: Role.pro,
    stripeCustomerId: session.customer as string,
    } as UserDto);}
}
