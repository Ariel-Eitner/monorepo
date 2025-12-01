import { Module } from '@nestjs/common';
import { CountriesController } from './countries.controller';
import { CountriesService } from './countries.service';
import { PrismaModule } from '@libs/prisma/prisma.module';
import { RedisModule } from '@libs/redis/src/redis.module';
import { ReferenceRedisService } from '../redis/reference-redis.service';

@Module({
	imports: [PrismaModule, RedisModule],
	controllers: [CountriesController],
	providers: [CountriesService, ReferenceRedisService],
})
export class CountriesModule {}
