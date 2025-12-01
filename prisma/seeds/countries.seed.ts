// prisma/seeds/countries.seed.ts

import { PrismaClient } from '../../generated/prisma/client';
// import { PrismaClient } from '@generated/prisma/client';

const countries = [
	{ iso: 'AR', name: 'Argentina' },
	{ iso: 'BO', name: 'Bolivia' },
	{ iso: 'BR', name: 'Brasil', active: false },
	{ iso: 'CL', name: 'Chile' },
	{ iso: 'CO', name: 'Colombia' },
	{ iso: 'CR', name: 'Costa Rica' },
	{ iso: 'CU', name: 'Cuba', active: false },
	{ iso: 'DO', name: 'República Dominicana' },
	{ iso: 'EC', name: 'Ecuador' },
	{ iso: 'SV', name: 'El Salvador' },
	{ iso: 'GT', name: 'Guatemala' },
	{ iso: 'HN', name: 'Honduras' },
	{ iso: 'MX', name: 'México' },
	{ iso: 'NI', name: 'Nicaragua' },
	{ iso: 'PA', name: 'Panamá' },
	{ iso: 'PY', name: 'Paraguay' },
	{ iso: 'PE', name: 'Perú' },
	{ iso: 'PR', name: 'Puerto Rico', active: false },
	{ iso: 'UY', name: 'Uruguay' },
	{ iso: 'VE', name: 'Venezuela' },
	{ iso: 'ES', name: 'España' },
];

export async function seedCountries(prisma: PrismaClient) {
	const start = performance.now();

	console.log('----- Seed: Countries -----');
	console.log(`Total países: ${countries.length}`);
	console.log(`Activos: ${countries.filter((c) => c.active !== false).length}`);
	console.log(`Inactivos: ${countries.filter((c) => c.active === false).length}`);

	const sizeBytes = Buffer.byteLength(JSON.stringify(countries), 'utf8');
	console.log(`Tamaño del seed: ${sizeBytes} bytes (${(sizeBytes / 1024).toFixed(2)} KB)`);

	await Promise.all(
		countries.map(async (c) => {
			const active = c.active !== false;

			await prisma.country.upsert({
				where: { iso: c.iso },
				update: { name: c.name, active },
				create: { iso: c.iso, name: c.name, active },
			});
		}),
	);

	const ms = performance.now() - start;

	console.log('Seed ejecutado correctamente');
	console.log(`Tiempo total: ${ms.toFixed(2)} ms (${(ms / 1000).toFixed(3)} s)`);
	return {
		count: countries.length,
		time: ms,
		size: sizeBytes,
	};
}
