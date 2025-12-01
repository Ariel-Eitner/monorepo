import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class ReferenceController {
	@GrpcMethod('ReferenceService', 'Ping')
	ping() {
		return { message: 'conectado' };
	}
}
