import { NestFactory } from '@nestjs/core';
import { ReferenceModule } from './reference.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { ENV } from '@config';
import { GrpcLoggingInterceptor } from '@libs/grpc-interceptors/src';

async function bootstrap() {
	const rootPath = process.cwd();
	const protoFile = process.env.REFERENCE_PROTO_PATH;
	if (!protoFile) {
		throw new Error('Missing env REFERENCE_PROTO_PATH');
	}

	const protoPath = join(rootPath, protoFile);
	console.log(ENV, ' desde reference');
	const app = await NestFactory.createMicroservice<MicroserviceOptions>(ReferenceModule, {
		transport: Transport.GRPC,
		options: {
			package: ENV.REFERENCE_PACKAGE_NAME,
			protoPath,
			url: `${ENV.REFERENCE_HOST}:${ENV.REFERENCE_PORT}`,
		},
	});
	app.useGlobalInterceptors(new GrpcLoggingInterceptor());
	await app.listen();
	console.log(`Reference microservice running on gRPC ${ENV.REFERENCE_HOST}:${ENV.REFERENCE_PORT}`);
}

bootstrap();
