import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CountriesService } from './countries.service';

@Controller()
export class CountriesController {
	constructor(private readonly countriesService: CountriesService) {}

	@GrpcMethod('ReferenceService', 'GetCountries')
	async getCountries(request: { includeProvinces?: boolean }) {
		const { includeProvinces = false } = request;

		const countries = await this.countriesService.getCountries(includeProvinces);

		return { countries };
	}
	@GrpcMethod('ReferenceService', 'GetCountryByIso')
	async getCountryByIso(request: { iso: string }) {
		const country = await this.countriesService.getCountryByIso(request.iso);
		return { country };
	}
}
