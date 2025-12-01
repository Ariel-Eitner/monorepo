import { Module } from '@nestjs/common';
import { ReferenceController } from './reference.controller';
import { ReferenceService } from './reference.service';
import { CountriesModule } from './countries/countries.module';
import { PrismaModule } from '@libs/prisma/prisma.module';
import { RedisModule } from '@libs/redis/src/redis.module';
import { CategoriesModule } from './categories/categories.module';

@Module({
	imports: [CountriesModule, PrismaModule, RedisModule, CategoriesModule],
	controllers: [ReferenceController],
	providers: [ReferenceService],
})
export class ReferenceModule {}
