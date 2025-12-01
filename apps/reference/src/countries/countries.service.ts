import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@libs/prisma/prisma.service';
import { ReferenceRedisService } from '../redis/reference-redis.service';

console.log(PrismaService);
@Injectable()
export class CountriesService {
	constructor(private readonly prisma: PrismaService, private readonly cache: ReferenceRedisService) {}

	async getCountries(includeProvinces: boolean = false) {
		const cacheKey = includeProvinces ? 'countries:with-provinces' : 'countries:only';

		return this.cache.getReference(cacheKey, async () => {
			return this.prisma.client.country.findMany({
				where: { active: true },
				orderBy: { name: 'asc' },
				include: includeProvinces ? { provinces: true } : undefined,
			});
		});
	}

	async getCountryByIso(iso: string) {
		const cacheKey = `country:${iso.toLowerCase()}`;

		const country = await this.cache.getReference(cacheKey, async () => {
			const data = await this.prisma.client.country.findUnique({
				where: { iso },
				include: { provinces: true },
			});
			return data;
		});

		if (!country) {
			throw new NotFoundException(`Country with ISO "${iso}" not found`);
		}

		return country;
	}
}
