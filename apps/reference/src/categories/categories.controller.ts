import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { CategoriesService } from './categories.service';

@Controller()
export class CategoriesController {
	constructor(private readonly categoriesService: CategoriesService) {}

	@GrpcMethod('ReferenceService', 'GetCategories')
	async getCategories() {
		const categories = await this.categoriesService.getCategories();
		return { items: categories };
	}
}
