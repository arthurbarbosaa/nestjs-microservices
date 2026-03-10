import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy, MessagePattern } from '@nestjs/microservices';
import { NOTIFICATION_SERVICE_RABBITMQ } from '../constants';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(NOTIFICATION_SERVICE_RABBITMQ)
    private readonly notificationClient: ClientProxy,
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('process-payment')
  handleProcessPayment(paymentData: any) {
    // Simulate payment processing
    console.log('[Payment Service] Processing payment:', paymentData);

    this.notificationClient.emit('payment-succeeded', {
      ...paymentData,
      status: 'paid',
    });
  }
}
