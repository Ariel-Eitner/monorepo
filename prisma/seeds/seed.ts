import 'dotenv/config';
import { seedCountries } from './countries.seed';
import { prisma } from '../../libs/prisma/prisma';
import { seedProvinces } from './provinces.seed';
import { seedCategories } from './categories.seed';

async function main() {
	console.log('===== Iniciando seeds =====\n');
	await seedCountries(prisma);
	await seedProvinces(prisma);
	await seedCategories(prisma);
}

main()
	.then(async () => {
		console.log('Seeds ejecutados correctamente');
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error('Error ejecutando seeds:', e);
		await prisma.$disconnect();
		process.exit(1);
	});
