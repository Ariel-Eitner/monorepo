import * as dotenv from 'dotenv';
dotenv.config();

export const ENV = {
	GATEWAY_HTTPS_PORT: process.env.GATEWAY_HTTPS_PORT ?? '3000',
	REFERENCE_PORT: process.env.REFERENCE_PORT ?? '50051',

	GATEWAY_HTTPS_HOST: process.env.GATEWAY_HTTPS_HOST ?? '0.0.0.0',
	REFERENCE_HOST: process.env.REFERENCE_HOST ?? '0.0.0.0',

	REFERENCE_PACKAGE_NAME: process.env.REFERENCE_PACKAGE_NAME ?? 'reference',
	DATABASE_URL: process.env.DATABASE_URL,
};
