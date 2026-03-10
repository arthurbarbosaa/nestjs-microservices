import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('order-created')
  sendOrderCreatedEmail(@Payload() orderData: any) {
    console.log('[Notification Service] Order created:', orderData);
  }

  @MessagePattern('payment-succeeded')
  sendPaymentSucceededEmail(@Payload() paymentData: any) {
    console.log('[Notification Service] Payment succeeded:', paymentData);
  }
}
