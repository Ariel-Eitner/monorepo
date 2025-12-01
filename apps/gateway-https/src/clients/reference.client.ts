import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

interface ReferenceService {
	Ping(data: {} /* Empty */): any; // type returned by gRPC, we will lastValueFrom
}

@Injectable()
export class ReferenceClient implements OnModuleInit {
	private svc!: ReferenceService;

	constructor(@Inject('REFERENCE_PACKAGE') private client: ClientGrpc) {}

	onModuleInit() {
		this.svc = this.client.getService<ReferenceService>('ReferenceService');
	}

	async ping(): Promise<{ message: string }> {
		const observable = this.svc.Ping({});
		return lastValueFrom(observable);
	}
}
