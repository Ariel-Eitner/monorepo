import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class ReferenceRedisService {
	private readonly PREFIX = 'reference:';

	constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}

	async getReference<T>(key: string, loader: () => Promise<T>): Promise<T> {
		const redisKey = `${this.PREFIX}${key}`;

		const cached = await this.redis.get(redisKey);
		if (cached) {
			return JSON.parse(cached);
		}

		const data = await loader();

		// sin TTL
		await this.redis.set(redisKey, JSON.stringify(data));

		return data;
	}

	async clearReference(key: string) {
		const redisKey = `${this.PREFIX}${key}`;
		await this.redis.del(redisKey);
	}

	async clearAll() {
		const keys = await this.redis.keys(`${this.PREFIX}*`);

		if (keys.length > 0) {
			await this.redis.del(keys);
		}
	}
}
