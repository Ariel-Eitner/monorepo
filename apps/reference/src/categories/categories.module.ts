import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { PrismaModule } from '@libs/prisma/prisma.module';
import { RedisModule } from '@libs/redis/src/redis.module';
import { ReferenceRedisService } from '../redis/reference-redis.service';

@Module({
	imports: [PrismaModule, RedisModule],
	controllers: [CategoriesController],
	providers: [CategoriesService, ReferenceRedisService],
})
export class CategoriesModule {}
