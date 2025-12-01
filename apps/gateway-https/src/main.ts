import { NestFactory } from '@nestjs/core';
import { ENV } from '@config';

import { GatewayHttpsModule } from './gateway-https.module';

async function bootstrap() {
	const app = await NestFactory.create(GatewayHttpsModule);
	app.enableCors();

	await app.listen(ENV.GATEWAY_HTTPS_PORT, ENV.GATEWAY_HTTPS_HOST);

	console.log(`🌐 Gateway running on http://${ENV.GATEWAY_HTTPS_HOST}:${ENV.GATEWAY_HTTPS_PORT}`);
}
bootstrap();
