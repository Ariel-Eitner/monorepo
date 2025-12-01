import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { LoggingMiddleware } from '@libs/logging';
import { GatewayHttpsController } from './gateway-https.controller';
import { GatewayHttpsService } from './gateway-https.service';
import { join } from 'path';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ReferenceController } from '@apps/reference/src/reference.controller';
import { ReferenceService } from '@apps/reference/src/reference.service';

const protoPath = process.env.REFERENCE_PROTO_PATH
	? join(process.cwd(), process.env.REFERENCE_PROTO_PATH)
	: join(process.cwd(), 'proto/reference.proto');

@Module({
	imports: [
		ClientsModule.register([
			{
				name: 'REFERENCE_PACKAGE',
				transport: Transport.GRPC,
				options: {
					package: 'reference',
					protoPath,
					url: `${process.env.REFERENCE_HOST}:${process.env.REFERENCE_PORT}`,
				},
			},
		]),
	],
	controllers: [GatewayHttpsController, ReferenceController],
	providers: [GatewayHttpsService, ReferenceService],
})
export class GatewayHttpsModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(LoggingMiddleware).forRoutes('*');
	}
}
