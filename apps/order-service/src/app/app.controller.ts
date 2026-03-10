import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';
import {
  PAYMENT_SERVICE_RABBITMQ,
  NOTIFICATION_SERVICE_RABBITMQ,
} from '../constants';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(PAYMENT_SERVICE_RABBITMQ)
    private readonly paymentClient: ClientProxy,
    @Inject(NOTIFICATION_SERVICE_RABBITMQ)
    private readonly notificationClient: ClientProxy,
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('order-created')
  handleOrderCreated(@Payload() orderData: any) {
    //Simulate order processing
    console.log('[Order Service] Received order:', orderData);

    this.paymentClient.emit('process-payment', orderData);
    this.notificationClient.emit('order-created', {
      ...orderData,
      status: 'created',
    });
  }
}
