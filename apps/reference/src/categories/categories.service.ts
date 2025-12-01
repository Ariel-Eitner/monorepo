import { Injectable } from '@nestjs/common';
import { PrismaService } from '@libs/prisma/prisma.service';
import { ReferenceRedisService } from '../redis/reference-redis.service';

@Injectable()
export class CategoriesService {
	constructor(private readonly prisma: PrismaService, private readonly redis: ReferenceRedisService) {}

	async getCategories() {
		return this.redis.getReference('categories', async () => {
			return this.prisma.client.category.findMany({
				orderBy: { name: 'asc' },
			});
		});
	}
}
