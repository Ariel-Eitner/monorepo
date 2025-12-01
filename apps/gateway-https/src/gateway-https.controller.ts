import { Controller, Get, Param, Query } from '@nestjs/common';
import { GatewayHttpsService } from './gateway-https.service';

@Controller()
export class GatewayHttpsController {
	constructor(private readonly gatewayHttpsService: GatewayHttpsService) {}

	@Get('reference')
	async checkReference() {
		const data = await this.gatewayHttpsService.pingReference();
		return {
			reference: data,
		};
	}

	@Get('reference/countries')
	async getCountries(@Query('includeProvinces') includeProvinces?: string) {
		const include = includeProvinces === 'true';
		return this.gatewayHttpsService.getCountries(include);
	}
	@Get('reference/countries/:iso')
	async getCountryByIso(@Param('iso') iso: string) {
		return this.gatewayHttpsService.getCountryByIso(iso.toUpperCase());
	}
	@Get('reference/categories')
	async getCategories() {
		return this.gatewayHttpsService.getCategories();
	}
}
