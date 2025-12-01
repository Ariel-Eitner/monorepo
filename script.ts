import { prisma } from './libs/prisma/prisma';

async function main() {
	const country = await prisma.country.create({
		data: {
			name: 'Argentina',
			iso: 'AR',
			active: true,
		},
	});
	console.log('Created country:', country);
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await prisma.$disconnect();
		process.exit(1);
	});
