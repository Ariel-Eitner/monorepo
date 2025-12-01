import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

interface ReferenceService {
	getCountries(request: { includeProvinces: boolean }): any;
	getCountryByIso(request: { iso: string }): any;
	getCategories(request: {}): any;
	ping(request: {}): any;
}

@Injectable()
export class GatewayHttpsService implements OnModuleInit {
	private referenceService!: ReferenceService;

	constructor(@Inject('REFERENCE_PACKAGE') private client: ClientGrpc) {}

	onModuleInit() {
		this.referenceService = this.client.getService<ReferenceService>('ReferenceService');
	}

	async getCountries(includeProvinces: boolean = false) {
		return lastValueFrom(this.referenceService.getCountries({ includeProvinces }));
	}
	async getCountryByIso(iso: string) {
		return lastValueFrom(this.referenceService.getCountryByIso({ iso }));
	}
	async pingReference() {
		return lastValueFrom(this.referenceService.ping({}));
	}
	async getCategories() {
		return lastValueFrom(this.referenceService.getCategories({}));
	}
}
