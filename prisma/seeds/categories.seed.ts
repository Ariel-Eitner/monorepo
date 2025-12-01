// prisma/seeds/categories.seed.ts

import { PrismaClient } from '@generated/prisma/client';

const categories = [
	{ slug: 'administracion-y-gestion', name: 'Administración y gestión' },
	{ slug: 'anestesiologia-y-dolor', name: 'Anestesiología y dolor' },
	{ slug: 'cardiologia', name: 'Cardiología' },
	{ slug: 'cirugia', name: 'Cirugía' },
	{ slug: 'dermatologia', name: 'Dermatología' },
	{ slug: 'diabetes', name: 'Diabetes' },
	{ slug: 'emergentologia', name: 'Emergentología' },
	{ slug: 'endocrinologia', name: 'Endocrinología' },
	{ slug: 'gastroenterologia', name: 'Gastroenterología' },
	{ slug: 'geriatria-y-gerontologia', name: 'Geriatría y gerontología' },
	{ slug: 'ginecologia', name: 'Ginecología' },
	{ slug: 'hematologia', name: 'Hematología' },
	{ slug: 'infectologia', name: 'Infectología' },
	{ slug: 'investigacion', name: 'Investigación' },
	{ slug: 'medicina-estetica', name: 'Medicina estética' },
	{ slug: 'medicina-familiar', name: 'Medicina familiar' },
	{ slug: 'medicina-general', name: 'Medicina general' },
	{ slug: 'medicina-intensiva', name: 'Medicina intensiva' },
	{ slug: 'medicina-interna', name: 'Medicina interna' },
	{ slug: 'medicina-laboral', name: 'Medicina laboral' },
	{ slug: 'medicina-legal-y-forense', name: 'Medicina legal y forense' },
	{ slug: 'nefrologia', name: 'Nefrología' },
	{ slug: 'neonatologia', name: 'Neonatología' },
	{ slug: 'neumologia', name: 'Neumología' },
	{ slug: 'neurologia', name: 'Neurología' },
	{ slug: 'nutricion', name: 'Nutrición' },
	{ slug: 'obstetricia', name: 'Obstetricia' },
	{ slug: 'oftalmologia', name: 'Oftalmología' },
	{ slug: 'oncologia', name: 'Oncología' },
	{ slug: 'pediatria', name: 'Pediatría' },
	{ slug: 'psicologia', name: 'Psicología' },
	{ slug: 'psiquiatria', name: 'Psiquiatría' },
	{ slug: 'radiologia', name: 'Radiología e imagenología' },
	{ slug: 'traumatologia', name: 'Traumatología' },
	{ slug: 'urologia', name: 'Urología' },
];

export async function seedCategories(prisma: PrismaClient) {
	const start = performance.now();

	console.log('----- Seed: Categories -----');
	console.log(`Total categorías: ${categories.length}`);

	const sizeBytes = Buffer.byteLength(JSON.stringify(categories), 'utf8');
	console.log(`Tamaño del seed: ${sizeBytes} bytes (${(sizeBytes / 1024).toFixed(2)} KB)`);

	await Promise.all(
		categories.map(async (c) => {
			await prisma.category.upsert({
				where: { slug: c.slug },
				update: { name: c.name },
				create: { slug: c.slug, name: c.name },
			});
		}),
	);

	const ms = performance.now() - start;

	console.log('Seed ejecutado correctamente');
	console.log(`Tiempo total: ${ms.toFixed(2)} ms (${(ms / 1000).toFixed(3)} s)`);
	return {
		count: categories.length,
		time: ms,
		size: sizeBytes,
	};
}
